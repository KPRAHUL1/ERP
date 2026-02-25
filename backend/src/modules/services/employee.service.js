const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  // Get all employees (Persons with Role 'Employee')
  async getAllEmployees() {
    return prisma.person.findMany({
      where: {
        roles: {
          some: {
            role: {
              name: 'Employee'
            }
          }
        }
      },
      include: {
        departments: { include: { department: true } },
        roles: { include: { role: true } }
      }
    });
  },

  // Get employee by ID
  async getEmployeeById(id) {
    return prisma.person.findUnique({
      where: { id: parseInt(id) },
      include: {
        departments: { include: { department: true } },
        roles: { include: { role: true } }
      }
    });
  },

  // Create employee
  async createEmployee(data) {
    // You may want to hash password and validate data here
    return prisma.person.create({
      data: {
        name: data.name,
        dob: new Date(data.dob),
        gender: data.gender,
        mobile: data.mobile,
        email: data.email,
        address: data.address,
        blood_group: data.blood_group,
        image: data.image,
        username: data.username,
        password: data.password, // hash before saving in production!
        departments: {
          create: data.departmentIds.map(deptId => ({
            department: { connect: { id: deptId } }
          }))
        },
        roles: {
          create: data.roleIds.map(roleId => ({
            role: { connect: { id: roleId } }
          }))
        }
      }
    });
  },

  // Update employee
  async updateEmployee(id, data) {
    return prisma.person.update({
      where: { id: parseInt(id) },
      data: {
        name: data.name,
        dob: new Date(data.dob),
        gender: data.gender,
        mobile: data.mobile,
        email: data.email,
        address: data.address,
        blood_group: data.blood_group,
        image: data.image,
        username: data.username,
        // password: hash if updating!
        // For departments/roles, handle relation updates as needed
      }
    });
  },

  // Delete employee
  async deleteEmployee(id) {
    return prisma.person.delete({
      where: { id: parseInt(id) }
    });
  }
};