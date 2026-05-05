package dev.lourencogabriel.transactionservice.dto;

import dev.lourencogabriel.transactionservice.model.TransactionItem;
import jakarta.validation.constraints.*;

import java.time.LocalDateTime;


public record TransactionItemDTO(
        @NotBlank(message = "productId required")
        String productId,
        @NotBlank(message = "productSku required")
        String productSku,
        @NotBlank(message = "productName required")
        String productName,
        @Positive(message = "price required and positive")
        int price_at_sale,
        @Positive(message = "quantity required and positive")
        int quantity,
        @Null
        LocalDateTime created_at
) {
        public TransactionItemDTO(TransactionItem entity) {
                this(
                        entity.getProductId(),
                        entity.getProductSku(),
                        entity.getProductName(),
                        entity.getPrice_at_sale(),
                        entity.getQuantity(),
                        entity.getCreated_at()
                );
        }
}
