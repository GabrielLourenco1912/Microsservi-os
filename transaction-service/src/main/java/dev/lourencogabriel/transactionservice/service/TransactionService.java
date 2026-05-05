package dev.lourencogabriel.transactionservice.service;

import dev.lourencogabriel.transactionservice.dto.TransactionDTO;
import dev.lourencogabriel.transactionservice.dto.StatusDTO;
import dev.lourencogabriel.transactionservice.dto.TransactionMessageDTO;
import dev.lourencogabriel.transactionservice.enums.Origin;
import dev.lourencogabriel.transactionservice.enums.Status;
import dev.lourencogabriel.transactionservice.model.Transaction;
import dev.lourencogabriel.transactionservice.model.TransactionItem;
import dev.lourencogabriel.transactionservice.producer.MessageProducer;
import dev.lourencogabriel.transactionservice.repository.TransactionRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository repository;
    private final MessageProducer messageProducer;

    @Transactional
    public List<TransactionDTO> getTransactions(String clientId) {
        List<Transaction> transactions;

        if (clientId.equals("0")) {
            transactions = this.repository.findAll();
        } else {
            transactions = this.repository.findByClientId(clientId);
        }

        return transactions.stream()
                .map(TransactionDTO::new).toList();
    }

    @Transactional
    public TransactionDTO getTransactionById(String id) {
        Transaction transaction = this.repository.findById(id)
                .orElseThrow();
        return new TransactionDTO(transaction);
    }

    @Transactional
    public TransactionDTO createTransaction(TransactionDTO dto) {
        Transaction transaction = new Transaction();
        transaction.setClientId(dto.clientId());
        transaction.setClientName(dto.clientName());

        List<TransactionItem> items = dto.items().stream().map(itemDto -> {
            TransactionItem item = new TransactionItem();
            item.setProductId(itemDto.productId());
            item.setProductName(itemDto.productName());
            item.setProductSku(itemDto.productSku());
            item.setQuantity(itemDto.quantity());
            item.setPrice_at_sale(itemDto.price_at_sale());

            item.setTransaction(transaction);

            return item;
        }).toList();

        transaction.setItems(items);

        Transaction savedTransaction = this.repository.save(transaction);

        return new TransactionDTO(savedTransaction);
    }

    @Transactional
    public TransactionDTO updateTransaction(String id, TransactionDTO data) {
        Transaction transaction = this.repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Transação não encontrada com ID: " + id));

        transaction.setClientId(data.clientId());
        transaction.setClientName(data.clientName());

        List<TransactionItem> items = data.items().stream().map(itemDto -> {
            TransactionItem item = new TransactionItem();
            item.setProductId(itemDto.productId());
            item.setProductName(itemDto.productName());
            item.setProductSku(itemDto.productSku());
            item.setQuantity(itemDto.quantity());
            item.setPrice_at_sale(itemDto.price_at_sale());

            item.setTransaction(transaction);

            return item;
        }).toList();

        transaction.setItems(items);

        Transaction saved = repository.save(transaction);
        return new TransactionDTO(saved);
    }

    @Transactional
    public TransactionDTO updateTransactionStatus(String id, StatusDTO dto) {
        Transaction transaction = this.repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Transação não encontrada com ID: " + id));

        if (transaction.getStatus() == Status.COMPLETED || transaction.getStatus() == Status.CANCELED) throw new RuntimeException("Transaction already completed, cannot be modified");

        transaction.setStatus(dto.status());

        if (dto.status() == Status.CANCELED) {
            messageProducer.sendMessageProductCancel(new TransactionMessageDTO(transaction.getId(), new TransactionDTO(transaction), false, Origin.TRANSACTION));
        }

        Transaction saved = repository.save(transaction);
        return new TransactionDTO(saved);
    }

    @Transactional
    public boolean deleteTransaction(String id) {
        this.repository.deleteById(id);
        return true;
    }

}