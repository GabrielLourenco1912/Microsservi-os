package dev.lourencogabriel.transactionservice.repository;

import dev.lourencogabriel.transactionservice.model.TransactionAggregate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionAggregateRepository extends JpaRepository<TransactionAggregate, String>
{
}
