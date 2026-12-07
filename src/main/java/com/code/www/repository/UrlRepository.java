package com.code.www.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.code.www.model.Url;

@Repository
public interface UrlRepository extends JpaRepository<Url, Integer>{
	Optional<Url>findByShortUrl(String shortUrl);
}
