package com.code.www.service;

import java.security.SecureRandom;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.code.www.model.Url;
import com.code.www.repository.UrlRepository;

import java.net.URI;

@Service
public class UrlServices {
	@Autowired
	UrlRepository repo;
	
	String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	public String generateShortUrl() {
		SecureRandom random = new SecureRandom();
		StringBuilder code = new StringBuilder();
		
		for (int i=0; i<5; i++) {
			int index = random.nextInt(CHARACTERS.length());
			code.append(CHARACTERS.charAt(index));
		}
		return code.toString();
		
		
	}
	//step1: To generate a short url
	public String shortUrl(String originalUrl) {
		String code = generateShortUrl();
		
		Url url = new Url();
		url.setLongUrl(originalUrl);
		url.setShortUrl(code);
		
		repo.save(url);
		
		return "http://localhost:6060/"+code;
			
	}

	
	//step 2: To navigate Original url based on short url
	public ResponseEntity<Void> getOriginalUrl(String shortUrl) {
		Url url = repo.findByShortUrl(shortUrl)
				.orElseThrow(()-> new RuntimeException("URL NOT FOUND"));
		String orgUrl = url.getLongUrl();
		return ResponseEntity.status(HttpStatus.FOUND)
				.location(URI.create(orgUrl)).build();
	}
	
	
	
	
	
	
	
	
	
	
}
