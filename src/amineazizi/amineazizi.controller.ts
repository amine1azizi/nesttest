import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { AmineAziziService } from './amineazizi.service';
import { CreateAmineAziziDto } from './dto/create-amineazizi.dto';
import { UpdateAmineaziziDto} from './dto/update-amineazizi.dto';

// Change route prefix to 'employees' as per exam
@Controller('employees') 
export class AmineAziziController {
  constructor(private readonly amineService: AmineAziziService) {}

  // Q1: POST employees/AddEmploye
  @Post('AddEmploye')
  create(@Body() createDto: CreateAmineAziziDto) {
    return this.amineService.create(createDto);
  }

  // Q2: GET employees/showEmployees
  @Get('showEmployees')
  findAll() {
    return this.amineService.findAll();
  }

  // Q2: GET employees/showEmploye/:id
  @Get('showEmploye/:id')
  findOne(@Param('id') id: string) {
    return this.amineService.findOne(id);
  }

  // Q3: DELETE employees/DeleteEmploye/:id
  @Delete('DeleteEmploye/:id')
  remove(@Param('id') id: string) {
    return this.amineService.remove(id);
  }

  // Q4: PUT employees/UpdateEmploye/:id
  @Put('UpdateEmploye/:id')
  update(@Param('id') id: string, @Body() updateDto: UpdateAmineaziziDto) {
    return this.amineService.update(id, updateDto);
  }

  // Q5: GET employees/searchByName/:name
  @Get('searchByName/:name')
  searchByName(@Param('name') name: string) {
    return this.amineService.findByName(name);
  }

  // Q6: POST employees/increaseSalary/:id
  @Post('increaseSalary/:id')
  increaseSalary(@Param('id') id: string, @Body('percentage') percentage: number) {
    return this.amineService.increaseSalary(id, percentage);
  }

  // Q7: GET employees/aboveAverage
  @Get('aboveAverage')
  getAboveAverage() {
    return this.amineService.findAboveAverage();
  }

  // Q8: GET employees/rank/:numRank
  @Get('rank/:numRank')
  getByRank(@Param('numRank') numRank: number) {
    return this.amineService.findByRank(numRank);
  }
}