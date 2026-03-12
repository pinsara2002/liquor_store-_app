package com.example.demo.model; // මෙතන ඔබේ package නම තිබිය යුතුයි

import jakarta.persistence.*;
import lombok.Data;

@Entity // මෙය Database එකේ Table එකක් බව පවසයි
@Table(name = "products") // Database එකේ අපි හැදූ table නම
@Data // Lombok මඟින් Getter/Setter ස්වයංක්‍රීයව සාදා දෙයි
public class Product {

    @Id // Primary Key එක ලෙස හඳුන්වයි
    @GeneratedValue(strategy = GenerationType.IDENTITY) // ID එක ස්වයංක්‍රීයව වැඩිවීමට (Auto-increment)
    private int id;

    private String name;
    private String category;
    private double price;
    private int stockQuantity;
    private String imageUrl;
}