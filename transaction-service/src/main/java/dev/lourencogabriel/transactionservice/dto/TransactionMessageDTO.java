package dev.lourencogabriel.transactionservice.dto;

import dev.lourencogabriel.transactionservice.enums.Origin;

public record TransactionMessageDTO(
    String ulidTransaction,
    TransactionDTO transaction,
    boolean approved,
    Origin origin
) {}
