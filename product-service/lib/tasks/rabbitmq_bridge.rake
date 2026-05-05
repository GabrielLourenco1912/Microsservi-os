namespace :rabbitmq do
  desc "Consumer message"
  task bridge: :environment do
    require 'bunny'
    require 'json'

    init_queue_name = 'product_queue'
    init_exchange_name = 'product_exchange'
    init_routing_key = 'product.transaction'
    init_routing_key_cancel = 'product.cancel'

    connection = Bunny.new(
      host: ENV.fetch('RABBITMQ_HOST', '127.0.0.1'),
      port: ENV.fetch('RABBITMQ_PORT', 5672),
      user: ENV.fetch('RABBITMQ_USER', 'guest'),
      pass: ENV.fetch('RABBITMQ_PASSWORD', 'guest'),
      vhost: ENV.fetch('RABBITMQ_VHOST', '/')
    )
    connection.start

    channel = connection.create_channel

    init_queue = channel.queue(init_queue_name, durable: true)
    init_exchange = channel.direct(init_exchange_name, durable: true)
    init_queue.bind(init_exchange, routing_key: init_routing_key)
    init_queue.bind(init_exchange, routing_key: init_routing_key_cancel)

    puts " [*] Worker Rails iniciado. Aguardando mensagens..."

    begin
      init_queue.subscribe(manual_ack: true, block: true) do |delivery_info, _properties, body|
        puts " [x] Mensagem recebida: \n\n#{body}"
        data = JSON.parse(body)

        items = data.dig('transaction', 'items') || []

        if delivery_info.routing_key == 'product.cancel'

          items.each do |item|
            product_id = item['productId']
            requested_quantity = item['quantity'].to_i

            product = Product.find_by(uuid: product_id)

            if product && requested_quantity > 0
              product.quantity += requested_quantity
              product.save!

            end
          end

          channel.ack(delivery_info.delivery_tag)
          next

        end

        begin

          all_items_approved = true

          items.each do |item|
            product_id = item['productId']
            requested_quantity = item['quantity'].to_i

            product = Product.find_by(uuid: product_id)

            if product.nil? || product.quantity < requested_quantity
              all_items_approved = false

              break
            end

            product.quantity -= requested_quantity
            product.save
          end

          data['origin'] = "PRODUCT"
          data['approved'] = all_items_approved

          routing_key_response = 'transaction.respond'
          exchange_response = "transaction_exchange"
          payload = data.to_json

          exchange = channel.direct(exchange_response, durable: true)

          exchange.publish(
            payload,
            routing_key: routing_key_response,
            content_type: 'application/json',
            persistent: true
          )

          puts " [v] Repassado para a Exchange com a Routing Key!\n\n #{payload}"

          channel.ack(delivery_info.delivery_tag)

        rescue StandardError => e
          puts "Erro ao processar: #{e.message}"

          channel.nack(delivery_info.delivery_tag, false, true)
        end
      end
    rescue Interrupt => _
      puts "\nFechando conexão..."
      connection.close
      exit(0)
    end
  end
end