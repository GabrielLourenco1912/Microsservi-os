package dev.lourencogabriel.transactionservice.repository;

import dev.lourencogabriel.transactionservice.model.TransactionItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Scanner;

@Repository
public interface TransactionItemRepository extends JpaRepository<TransactionItem, String>
{
}