package com.example.ems.service;
import com.example.ems.entity.Employee;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@Service
public class EmployeeService {
 private final EmployeeRepository repo;
 public EmployeeService(EmployeeRepository repo){this.repo=repo;}
 public List<Employee> getAll(){return repo.findAll();}
 public Employee getById(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Employee not found"));}
 public Employee create(Employee e){
  if(repo.findByEmail(e.getEmail()).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
  return repo.save(e);
 }
 public Employee update(Long id,Employee e){
  Employee old=getById(id);
  repo.findByEmail(e.getEmail()).ifPresent(found->{if(!found.getId().equals(id)) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");});
  old.setFirstName(e.getFirstName()); old.setLastName(e.getLastName()); old.setEmail(e.getEmail()); old.setDepartment(e.getDepartment()); old.setDesignation(e.getDesignation());
  return repo.save(old);
 }
 public void delete(Long id){repo.delete(getById(id));}
}
