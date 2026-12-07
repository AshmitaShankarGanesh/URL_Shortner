package com.code.www.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.code.www.service.UrlServices;

@RestController
public class UrlController {

	@Autowired
	UrlServices service;
	
	@PostMapping("/short")
	public String genShort(@RequestBody String orgUrl) {
		return service.shortUrl(orgUrl);
	}
	
	@GetMapping("/{code}")
	public ResponseEntity<Void> getOrgUrl(@PathVariable String code) {
		return service.getOriginalUrl(code);
	}
}
