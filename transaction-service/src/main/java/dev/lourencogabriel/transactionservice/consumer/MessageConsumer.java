package dev.lourencogabriel.transactionservice.consumer;

import dev.lourencogabriel.transactionservice.config.RabbitMQConfig;
import dev.lourencogabriel.transactionservice.dto.TransactionMessageDTO;
import dev.lourencogabriel.transactionservice.enums.Origin;
import dev.lourencogabriel.transactionservice.enums.Status;
import dev.lourencogabriel.transactionservice.model.Transaction;
import dev.lourencogabriel.transactionservice.model.TransactionAggregate;
import dev.lourencogabriel.transactionservice.producer.MessageProducer;
import dev.lourencogabriel.transactionservice.repository.TransactionAggregateRepository;
import dev.lourencogabriel.transactionservice.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
@RequiredArgsConstructor
public class MessageConsumer {
    private final TransactionAggregateRepository aggregateRepository;
    private final TransactionRepository transactionRepository;
    private final MessageProducer messageProducer;

    @Transactional
    @RabbitListener(queues = RabbitMQConfig.QUEUE)
    public void receiveMessage(TransactionMessageDTO payload) {
        log.info("Processando mensagem para a transação: {}", payload.ulidTransaction());

        TransactionAggregate aggregate = aggregateRepository.findById(payload.ulidTransaction())
                .orElseThrow(() -> new IllegalArgumentException("Aggregate não encontrado: " + payload.ulidTransaction()));

        Transaction transaction = transactionRepository.findById(payload.ulidTransaction())
                .orElseThrow(() -> new IllegalArgumentException("Transaction não encontrada: " + payload.ulidTransaction()));

        log.info("Approved: {}", payload.approved());

        if (payload.origin() == Origin.CLIENT) {
            processClientResponse(payload, aggregate, transaction);
        } else if (payload.origin() == Origin.PRODUCT) {
            processProductResponse(payload, aggregate, transaction);
        } else {
            log.warn("Origem desconhecida na mensagem: {}", payload.origin());
        }
    }

    private void processClientResponse(TransactionMessageDTO payload, TransactionAggregate aggregate, Transaction transaction) {
        aggregate.setClientRespond(true);
        aggregate.setClientApproved(payload.approved());

        if (payload.approved()) {
            TransactionMessageDTO messageSend = new TransactionMessageDTO(
                    payload.ulidTransaction(),
                    payload.transaction(),
                    false,
                    Origin.TRANSACTION
            );
            aggregateRepository.save(aggregate);
            messageProducer.sendMessageProduct(messageSend);
        } else {
            transaction.setStatus(Status.CANCELED);
            transactionRepository.save(transaction);
            aggregateRepository.delete(aggregate);
        }
    }

    private void processProductResponse(TransactionMessageDTO payload, TransactionAggregate aggregate, Transaction transaction) {
        aggregate.setProductRespond(true);
        aggregate.setProductApproved(payload.approved());

        if (payload.approved()) {
            transaction.setStatus(Status.CONFIRMED);
        } else {
            transaction.setStatus(Status.CANCELED);
        }

        transactionRepository.save(transaction);
        aggregateRepository.delete(aggregate);
    }
}
