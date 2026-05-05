package dev.lourencogabriel.transactionservice.dto;

import dev.lourencogabriel.transactionservice.dto.validation.ValidationGroup;
import dev.lourencogabriel.transactionservice.enums.Status;
import dev.lourencogabriel.transactionservice.model.Transaction;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.validation.annotation.Validated;

import java.time.LocalDateTime;
import java.util.List;

public record TransactionDTO(
        @Null(groups = ValidationGroup.OnCreate.class)
        String id,
        @NotBlank(message = "clientId required")
        String clientId,
        @NotBlank(message = "clientName required")
        String clientName,
        @Null(groups = ValidationGroup.OnCreate.class)
        Status status,
        @Null
        LocalDateTime created_at,
        @Null
        LocalDateTime updated_at,

        @NotEmpty(message = "Transactions items (min 1) is required")
        @Valid
        List<TransactionItemDTO> items
) {
        public TransactionDTO(Transaction entity) {
                this(
                        entity.getId(),
                        entity.getClientId(),
                        entity.getClientName(),
                        entity.getStatus(),
                        entity.getCreated_at(),
                        entity.getUpdated_at(),
                        entity.getItems().stream().map(TransactionItemDTO::new).toList()
                );
        }
}