import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { get } from 'http';

interface Student {
    id: string;
    name: string;
    email: string;
}

@Controller('students')
export class StudentsController {
    private students:Student[] = [
        { id: '1', name: 'Juan Pérez', email:'juan.perez@example.com' },
        { id: '2', name: 'María Gómez', email:'maria.gomez@example.com' },
        { id: '3', name: 'Carlos Rodríguez', email:'carlos.rodriguez@example.com' },
    ];

    @Get()
    getAllStudents(): Student[] {
        return this.students;
    }

    @Get(':id')
    getStudentById(@Param('id') id: string) {
        const student = this.students.find(student => student.id === id);
        if (!student) {
            return { message: 'Student not found' } as any;
        }
        return student; 
    }

    @Post()
    createStudent(@Body() body: Student) {
        const newStudent ={
            ...body,
            id: `student_${(this.students.length + 1).toString()}`,
        }
        this.students.push(newStudent);
        return { message: 'Student created successfully' };
    }

    @Delete(':id')
    deleteStudent(@Param('id') id: string) {
        this.students = this.students.filter(student => student.id !== id);
        return { message: 'Student deleted successfully' };
    
    }

    @Put(':id')
    updateStudent(@Param('id') id: string, @Body() body: Student) {
        const studentIndex = this.students.findIndex(student => student.id === id);
        const currentStudent = this.students.find(student => student.id === id);

        if (studentIndex === -1) {
            return { message: 'Student not found' };
        }

        this.students[studentIndex] = { ...currentStudent, ...body };
        return { message: 'Student updated successfully' };
    }

}
