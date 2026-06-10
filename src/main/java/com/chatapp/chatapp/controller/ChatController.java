package com.chatapp.chatapp.controller;

//import com.chatapp.chatapp.model.ChatMessage;
//import org.springframework.messaging.handler.annotation.MessageMapping;
//import org.springframework.messaging.handler.annotation.SendTo;
//import org.springframework.stereotype.Controller;
//
//@Controller
//public class ChatController {
//
//    @MessageMapping("/sendMessage")
//    @SendTo("/topic/messages")
//    public ChatMessage sendMessage(ChatMessage message) {
//        return message;
//    }
//}

import com.chatapp.chatapp.model.ChatMessage;
import com.chatapp.chatapp.model.Message;
import com.chatapp.chatapp.repository.MessageRepository;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Controller
public class ChatController {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    private final Set<String> users = ConcurrentHashMap.newKeySet();

    @MessageMapping("/sendMessage")
    @SendTo("/topic/messages")
    public ChatMessage sendMessage(ChatMessage message) {

        users.add(message.getSender()); // store user

        Message msg = new Message();
        msg.setSender(message.getSender());
        msg.setReceiver("GROUP");
        msg.setContent(message.getContent());
        msg.setTimestamp(LocalDateTime.now());

        messageRepository.save(msg);

        return message;
    }

    @MessageMapping("/getUsers")
    @SendTo("/topic/users")
    public Set<String> getUsers() {
        return users;
    }

    @MessageMapping("/addUser")
    @SendTo("/topic/users")
    public Set<String> addUser(ChatMessage message) {
        users.add(message.getSender());
        return users;
    }

//    @MessageMapping("/privateMessage")
//    public void sendPrivateMessage(ChatMessage message) {
//
//        System.out.println("PRIVATE: " + message.getSender() + " -> " + message.getReceiver());
//        // send to specific user
//        messagingTemplate.convertAndSendToUser(
//                message.getReceiver(),
//                "/queue/messages",
//                message
//        );
//    }

    @MessageMapping("/privateMessage")
    public void sendPrivateMessage(ChatMessage message) {

        System.out.println("PRIVATE: " + message.getSender() + " -> " + message.getReceiver());

        Message msg = new Message();
        msg.setSender(message.getSender());
        msg.setReceiver(message.getReceiver());
        msg.setContent(message.getContent());
        msg.setTimestamp(LocalDateTime.now());

        messageRepository.save(msg);

        messagingTemplate.convertAndSend(
                "/topic/private/" + message.getReceiver(),
                message
        );
    }

//    @MessageMapping("/getChatHistory")
//    public void getChatHistory(ChatMessage request) {
//
//        String sender = request.getSender();
//        String receiver = request.getReceiver();
//
//        // get both directions
//        List<Message> messages1 = messageRepository.findBySenderAndReceiver(sender, receiver);
//        List<Message> messages2 = messageRepository.findBySenderAndReceiver(receiver, sender);
//
//        List<Message> allMessages = new ArrayList<>();
//        allMessages.addAll(messages1);
//        allMessages.addAll(messages2);
//
//        // send back ONLY to that user
//        messagingTemplate.convertAndSendToUser(
//                sender,
//                "/queue/history",
//                allMessages
//        );
//    }

    @MessageMapping("/getChatHistory")
    public void getChatHistory(ChatMessage request) {

        System.out.println("================================");
        System.out.println("HISTORY REQUEST:");
        System.out.println("Sender : " + request.getSender());
        System.out.println("Receiver : " + request.getReceiver());

        List<Message> messages = messageRepository.getChat(
                request.getSender(),
                request.getReceiver()
        );

        System.out.println("Messages Found = " + messages.size());

//        messagingTemplate.convertAndSendToUser(
//                request.getSender(),
//                "/queue/history",
//                messages
//        );

        messagingTemplate.convertAndSend(
                "/topic/history/" + request.getSender(),
                messages
        );
    }

    @MessageMapping("/getGroupHistory")
    public void getGroupHistory(ChatMessage request) {

        List<Message> messages =
                messageRepository.findByReceiverOrderByTimestamp("GROUP");

        messagingTemplate.convertAndSend(
                "/topic/groupHistory/" + request.getSender(),
                messages
        );
    }


}