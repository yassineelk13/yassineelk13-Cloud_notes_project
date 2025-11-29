package com.cloudnotes.cloudnotes_backend.controller;



import com.cloudnotes.cloudnotes_backend.dto.LoginRequest;
import com.cloudnotes.cloudnotes_backend.dto.RegisterRequest;
import com.cloudnotes.cloudnotes_backend.entity.User;
import com.cloudnotes.cloudnotes_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    // ← PLUS DE JwtService ici !

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            System.out.println("=== INSCRIPTION ===");
            System.out.println("Username: " + request.getUsername());
            System.out.println("Email: " + request.getEmail());

            // Vérifier si l'email existe déjà
            if (userRepository.existsByEmail(request.getEmail())) {
                System.out.println("Email déjà utilisé");
                return ResponseEntity.badRequest().body(
                        Map.of("error", "Cet email est déjà utilisé")
                );
            }

            // Créer l'utilisateur
            User user = new User();
            user.setUsername(request.getUsername());
            user.setEmail(request.getEmail());
            user.setPassword(passwordEncoder.encode(request.getPassword()));

            User savedUser = userRepository.save(user);

            System.out.println("Utilisateur créé avec ID: " + savedUser.getId());

            // Générer un token simple (sans JWT)
            String token = "token-" + savedUser.getId() + "-" + System.currentTimeMillis();

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Utilisateur créé avec succès");
            response.put("userId", savedUser.getId());
            response.put("token", token);
            response.put("email", savedUser.getEmail());
            response.put("username", savedUser.getUsername());

            System.out.println("Réponse envoyée: " + response);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            System.out.println("ERREUR: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(
                    Map.of("error", "Erreur lors de l'inscription: " + e.getMessage())
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            System.out.println("=== CONNEXION ===");
            System.out.println("Email: " + request.getEmail());

            User user = userRepository.findByEmail(request.getEmail())
                    .orElse(null);

            if (user == null) {
                System.out.println("Utilisateur non trouvé");
                return ResponseEntity.badRequest().body(
                        Map.of("error", "Email ou mot de passe incorrect")
                );
            }

            if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                System.out.println("Mot de passe incorrect");
                return ResponseEntity.badRequest().body(
                        Map.of("error", "Email ou mot de passe incorrect")
                );
            }

            // Générer un token simple (sans JWT)
            String token = "token-" + user.getId() + "-" + System.currentTimeMillis();

            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("email", user.getEmail());
            response.put("username", user.getUsername());
            response.put("userId", user.getId());

            System.out.println("Connexion réussie pour: " + user.getEmail());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            System.out.println("ERREUR: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(
                    Map.of("error", "Erreur lors de la connexion: " + e.getMessage())
            );
        }
    }
}
