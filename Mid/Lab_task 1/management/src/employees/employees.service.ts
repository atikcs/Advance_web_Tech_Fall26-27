import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Employee } from './entities/employee.entity.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';

@Injectable()
export class EmployeesService {
  constructor(@InjectRepository(Employee) private readonly employees: Repository<Employee>) {}
  async create(dto: CreateEmployeeDto) { try { const employee = this.employees.create(dto); await this.employees.save(employee); return this.findOne(employee.id); } catch (e) { if (e instanceof QueryFailedError) throw new ConflictException('Could not create employee. Check whether the email is already in use.'); throw e; } }
  findAll() { return this.employees.find({ order: { id: 'ASC' } }); }
  async findOne(id: number) { const employee = await this.employees.findOne({ where: { id } }); if (!employee) throw new NotFoundException(`Employee with ID ${id} not found`); return employee; }
  async update(id: number, dto: UpdateEmployeeDto) { const employee = await this.findOne(id); Object.assign(employee, dto); try { await this.employees.save(employee); } catch (e) { if (e instanceof QueryFailedError) throw new ConflictException('Could not update employee. Check whether the email is already in use.'); throw e; } return this.findOne(id); }
  async remove(id: number) { const employee = await this.findOne(id); await this.employees.remove(employee); return { message: `Employee with ID ${id} deleted successfully`, deletedEmployee: employee }; }
}
