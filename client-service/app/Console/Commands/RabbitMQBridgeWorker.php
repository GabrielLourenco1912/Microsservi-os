<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;

#[Signature('rabbitmq:bridge')]
#[Description('Consumer message')]
class RabbitMQBridgeWorker extends Command
{
    public function handle()
    {
        $initQueue = 'client_queue';
        $initExchange = 'client_exchange';
        $InitRoutingKey = 'client.transaction';

        $connection = new AMQPStreamConnection(
            env('RABBITMQ_HOST', '127.0.0.1'),
            env('RABBITMQ_PORT', 5672),
            env('RABBITMQ_USER', 'guest'),
            env('RABBITMQ_PASSWORD', 'guest'),
            env('RABBITMQ_VHOST', '/')
        );

        $channel = $connection->channel();

        $channel->queue_declare($initQueue, false, true, false, false);
        $channel->exchange_declare($initExchange, 'direct', false, true, false);
        $channel->queue_bind($initQueue, $initExchange, $InitRoutingKey);

        $this->info(" [*] Worker Laravel iniciado. Aguardando mensagens...\n");

        $callback = function ($msg) use ($channel, $initQueue) {
            $this->info(" [x] Mensagem recebida: \n\n" . $msg->body . "\n");

            $data = json_decode($msg->body, true);

            try {
                $user_id = $data['transaction']['clientId'];

                $approved = User::where('uuid', $user_id)->exists();

                $data['origin'] = "CLIENT";
                $data['approved'] = $approved;
                $data = json_encode($data);

                $amqpMessage = new AMQPMessage($data, [
                    'content_type' => 'application/json',
                    'delivery_mode' => AMQPMessage::DELIVERY_MODE_PERSISTENT
                ]);

                $routingKeyResponse = 'transaction.respond';
                $exchangeResponse = "transaction_exchange";

                $channel->basic_publish(
                    $amqpMessage,
                    exchange: $exchangeResponse,
                    routing_key: $routingKeyResponse
                );

                $this->info(" [v] Repassado para a Exchange com a Routing Key!\n\n" . $data);

                $msg->ack();
            } catch (\Exception $e) {
                $this->error("Erro ao processar: " . $e->getMessage());

                $msg->nack(true);
            }
        };

        $channel->basic_consume($initQueue, '', false, false, false, false, $callback);

        while ($channel->is_open()) {
            $channel->wait();
        }

        $connection->close();
    }
}
