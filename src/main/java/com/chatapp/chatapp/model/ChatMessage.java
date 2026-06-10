package com.chatapp.chatapp.model;

import lombok.Data;

@Data
public class ChatMessage {
    private String sender;
    private String content;
    private String timestamp;
    private String receiver;
}