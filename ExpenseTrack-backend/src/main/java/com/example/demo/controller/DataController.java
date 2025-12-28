package com.example.demo.controller;

import com.example.demo.Entity.Expense;
import com.example.demo.Repository.DataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class DataController {

    @Autowired
    DataRepository dataRepository;

    @GetMapping("/get-expenses")
    public ResponseEntity<List<Expense>> hereTest(){
       List<Expense> expenseList;
       expenseList = dataRepository.findAll();
       if(!expenseList.isEmpty()){
           System.out.println("There are some expenses");
           return ResponseEntity.status(200)
                   .body(expenseList);
       }else{
           System.out.println("No expense found");
           return ResponseEntity.status(200)
                   .body(expenseList);
       }
    }

    @GetMapping("/get-expense/{id}")
    public ResponseEntity<Expense> getExpense(@PathVariable long id){
        if(dataRepository.existsById(id)){
            Expense expense = dataRepository.findById(id).orElse(null);
            return ResponseEntity.status(200).body(expense);
        }
        return ResponseEntity.status(500).build();
    }

    @PostMapping("add-expense")
    public ResponseEntity<Expense> addExpense(@RequestBody Expense expense){
        try{
            Expense resultExpense = dataRepository.save(expense);
            return ResponseEntity.status(200).body(resultExpense);
        }catch (Exception e){
            System.out.println(e);
            return ResponseEntity.status(500).build();
        }
    }

    @DeleteMapping("delete-expense/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable long id){
        if(dataRepository.existsById(id)) {
            dataRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }else{
            System.out.println("Requested expense is not found no deletion made");
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("update-expense/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable long id,@RequestBody Expense expense){
        if(dataRepository.existsById(id)){
            expense.setId(id);
           Expense updatedExpense = dataRepository.save(expense);
            return  ResponseEntity.status(200).body(updatedExpense);
        }else{
            return  ResponseEntity.status(404).build();
        }
    }
}
