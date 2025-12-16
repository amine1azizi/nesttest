import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAmineAziziDto } from './dto/create-amineazizi.dto';
import { UpdateAmineaziziDto} from './dto/update-amineazizi.dto';
import { AmineAzizi, AmineAziziDocument } from './amineazizi.schema';
import { SalaryAlertGateway } from '../salary-alert/salary-alert.gateway';

@Injectable()
export class AmineAziziService {
  constructor(
    @InjectModel(AmineAzizi.name) private amineModel: Model<AmineAziziDocument>,
    private salaryAlertGateway: SalaryAlertGateway // Inject Gateway for Q9
  ) {}

  // Q1: Add Employee
  async create(createDto: CreateAmineAziziDto): Promise<AmineAzizi> {
    const created = await new this.amineModel(createDto).save();
    await this.checkSalaries(); // Check for Q9 alert
    return created;
  }

  // Q2: Show All
  async findAll(): Promise<AmineAzizi[]> {
    return this.amineModel.find().exec();
  }

  // Q2: Show One
  async findOne(id: string): Promise<AmineAzizi> {
    return this.amineModel.findById(id).exec();
  }

  // Q3: Delete
  async remove(id: string): Promise<any> {
    return this.amineModel.findByIdAndDelete(id).exec();
  }

  // Q4: Update
  async update(id: string, updateDto: UpdateAmineaziziDto): Promise<AmineAzizi> {
    const updated = await this.amineModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    await this.checkSalaries(); // Check for Q9 alert
    return updated;
  }

  // Q5: Search by Name
  async findByName(name: string): Promise<AmineAzizi[]> {
    return this.amineModel.find({ FullName: name }).exec();
  }

  // Q6: Increase Salary
  async increaseSalary(id: string, percentage: number): Promise<AmineAzizi> {
    const employee = await this.amineModel.findById(id);
    if (!employee) throw new NotFoundException('Employee not found');

    const increaseAmount = employee.Salary * (percentage / 100);
    employee.Salary += increaseAmount;
    
    const saved = await employee.save();
    await this.checkSalaries(); // Check for Q9 alert
    return saved;
  }

  // Q7: Above Average
  async findAboveAverage(): Promise<AmineAzizi[]> {
    // 1. Calculate Average
    const result = await this.amineModel.aggregate([
      { $group: { _id: null, avgSalary: { $avg: '$Salary' } } }
    ]);
    
    if (result.length === 0) return [];
    const average = result[0].avgSalary;

    // 2. Find employees above that average
    return this.amineModel.find({ Salary: { $gt: average } }).exec();
  }

  // Q8: Find by Rank (>= val)
  async findByRank(rankVal: number): Promise<AmineAzizi[]> {
    return this.amineModel.find({ Rank: { $gte: rankVal } }).exec();
  }

  // Q9: Check Salaries for Socket Alert
  private async checkSalaries() {
    const count = await this.amineModel.countDocuments({ Salary: { $gt: 4000 } });
    if (count > 0) {
      this.salaryAlertGateway.sendHighSalaryAlert(count);
    }
  }
}