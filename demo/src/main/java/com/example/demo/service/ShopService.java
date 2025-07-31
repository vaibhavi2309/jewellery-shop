package com.example.demo.service;
import com.example.demo.model.Shop;
import com.example.demo.repository.ShopRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ShopService {
    private final ShopRepository repo;

    public ShopService(ShopRepository repo){
        this.repo = repo;
    }

    public List<Shop> getAll(){
        return repo.findAll();
    }

    public Optional<Shop> getById(Long id){
        return repo.findById(id);
    }

    public Shop save(Shop shop){
        return repo.save(shop);
    }

    public Shop update(Long id,Shop shop){
        shop.setId(id);
        return repo.save(shop);

    }

    public void delete(Long id){
        repo.deleteById(id);
    }
}
