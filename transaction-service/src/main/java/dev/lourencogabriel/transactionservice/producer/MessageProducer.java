package dev.lourencogabriel.transactionservice.producer;

import dev.lourencogabriel.transactionservice.config.RabbitMQConfig;
import dev.lourencogabriel.transactionservice.dto.TransactionMessageDTO;
import dev.lourencogabriel.transactionservice.model.TransactionAggregate;
import dev.lourencogabriel.transactionservice.repository.TransactionAggregateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MessageProducer {
    private final RabbitTemplate rabbitTemplate;
    private final TransactionAggregateRepository repository;

    public void sendMessageClient(TransactionMessageDTO message) {
        repository.save(new TransactionAggregate(message.ulidTransaction()));

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.EXCHANGE_SEND_CLIENT,
                RabbitMQConfig.ROUTE_SEND_CLIENT,
                message
        );
    }

    public void sendMessageProduct(TransactionMessageDTO message) {
        repository.save(new TransactionAggregate(message.ulidTransaction()));

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.EXCHANGE_SEND_PRODUCT,
                RabbitMQConfig.ROUTE_SEND_PRODUCT,
                message
        );
    }

    public void sendMessageProductCancel(TransactionMessageDTO message) {
        repository.save(new TransactionAggregate(message.ulidTransaction()));

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.EXCHANGE_SEND_PRODUCT,
                RabbitMQConfig.ROUTE_SEND_PRODUCT_CANCEL,
                message
        );
    }
}
