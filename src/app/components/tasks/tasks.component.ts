import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  tasktext: string = '';
  tasks: string[] = [];;


  addtask(){
    if (this.tasktext.trim() !=='')
      this.tasks.push(this.tasktext.trim());
    this.tasktext= '';
  }
  deleteTask(index:number){
    this.tasks.splice(index , 1)

  }
}
