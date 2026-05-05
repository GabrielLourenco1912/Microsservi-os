package dev.lourencogabriel.transactionservice.controller;

import dev.lourencogabriel.transactionservice.dto.TransactionDTO;
import dev.lourencogabriel.transactionservice.dto.StatusDTO;
import dev.lourencogabriel.transactionservice.dto.TransactionMessageDTO;
import dev.lourencogabriel.transactionservice.dto.validation.ValidationGroup;
import dev.lourencogabriel.transactionservice.enums.Origin;
import dev.lourencogabriel.transactionservice.producer.MessageProducer;
import dev.lourencogabriel.transactionservice.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Scanner;

@RestController
@RequestMapping("api/transactions")
@RequiredArgsConstructor
@Validated
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {
    private final TransactionService service;
    private final MessageProducer message;

    @GetMapping
    public List<TransactionDTO> getTransactions(
            @RequestParam(required = false, defaultValue = "0") String clientId
    ) {
        return this.service.getTransactions(clientId);
    }

    @PostMapping
    public ResponseEntity<TransactionDTO> createTransaction(
            @RequestBody @Validated(ValidationGroup.OnCreate.class) TransactionDTO request
    ) {
        TransactionDTO response = this.service.createTransaction(request);
        TransactionMessageDTO messageDTO = new TransactionMessageDTO(response.id(), response, false, Origin.TRANSACTION);
        message.sendMessageClient(messageDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TransactionDTO> show(@PathVariable String id) {
        TransactionDTO response = this.service.getTransactionById(id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public TransactionDTO updateTransactionStatus(
            @PathVariable String id,
            @RequestBody @Valid StatusDTO status
    ) {
        return this.service.updateTransactionStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        boolean deleted = this.service.deleteTransaction(id);

        if (deleted) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}
