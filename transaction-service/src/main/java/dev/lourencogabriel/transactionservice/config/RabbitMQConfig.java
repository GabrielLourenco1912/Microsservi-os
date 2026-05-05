package dev.lourencogabriel.transactionservice.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.*;

@Configuration
public class RabbitMQConfig {
    public static final String QUEUE = "transaction_queue";
    public static final String EXCHANGE = "transaction_exchange";
    public static final String ROUTE = "transaction.respond";
    public static final String ROUTE_SEND_CLIENT = "client.transaction";
    public static final String ROUTE_SEND_PRODUCT = "product.transaction";
    public static final String EXCHANGE_SEND_CLIENT = "client_exchange";
    public static final String EXCHANGE_SEND_PRODUCT = "product_exchange";
    public static final String ROUTE_SEND_PRODUCT_CANCEL = "product.cancel";

    @Bean
    public Queue queue() {
        return new Queue(QUEUE, true);
    }

    @Bean
    public DirectExchange exchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding binding(Queue queue, DirectExchange exchange) {
        return BindingBuilder.bind(queue).to(exchange).with(ROUTE);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}