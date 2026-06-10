package com.chatapp.chatapp.repository;

import com.chatapp.chatapp.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("SELECT m FROM Message m WHERE " +
            "(m.sender = :user1 AND m.receiver = :user2) OR " +
            "(m.sender = :user2 AND m.receiver = :user1) " +
            "ORDER BY m.timestamp")
    List<Message> getChat(@Param("user1") String user1,
                          @Param("user2") String user2);

    List<Message> findBySenderAndReceiver(String sender, String receiver);

    List<Message> findByReceiverAndSender(String receiver, String sender);

    List<Message> findByReceiverOrderByTimestamp(String receiver);
}