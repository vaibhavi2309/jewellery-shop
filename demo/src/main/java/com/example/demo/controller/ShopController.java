package com.example.demo.controller;
import com.example.demo.model.Shop;
import com.example.demo.service.ShopService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/shops")
public class ShopController {
    private final ShopService service;

    public ShopController(ShopService service){
        this.service = service;
    }

    @GetMapping
    public List<Shop> getAll(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Optional<Shop>
    getById(@PathVariable Long id){
        return service.getById(id);
    }

    @PostMapping
    public Shop create(@RequestBody Shop shop){
        return service.save(shop);
    }

    @PutMapping("/{id}")
    public Shop update(@PathVariable Long id,@RequestBody Shop shop){
        return service.update(id,shop);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id){
        service.delete(id);
        return "Deleted..";
    }
}
