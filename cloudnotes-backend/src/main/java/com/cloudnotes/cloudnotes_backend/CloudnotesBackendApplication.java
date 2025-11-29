package com.cloudnotes.cloudnotes_backend;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@SpringBootApplication
@RestController
public class CloudnotesBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(CloudnotesBackendApplication.class, args);
	}

	@GetMapping("/")
	public Map<String, String> home() {
		Map<String, String> response = new HashMap<>();
		response.put("message", "Bienvenue sur CloudNotes Backend !");
		response.put("status", "running");
		return response;
	}

	@GetMapping("/api/test")
	public Map<String, String> test() {
		Map<String, String> response = new HashMap<>();
		response.put("message", "API fonctionne !");
		response.put("status", "success");
		return response;
	}
}
