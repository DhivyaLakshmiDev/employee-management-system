package com.example.ems.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="employees")
public class Employee {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Column(nullable=false) private String firstName;
 @NotBlank @Column(nullable=false) private String lastName;
 @Email @NotBlank @Column(nullable=false, unique=true) private String email;
 private String department;
 private String designation;
 public Employee() {}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getFirstName(){return firstName;} public void setFirstName(String v){firstName=v;}
 public String getLastName(){return lastName;} public void setLastName(String v){lastName=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
 public String getDesignation(){return designation;} public void setDesignation(String v){designation=v;}
}
