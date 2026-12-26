'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint('Airports',{
    fields: ['CityId'],
    type: 'foreign key',
    name: 'airports_cityId_fkey',
  
      references: {
        table: 'Cities',
        field: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    })
   
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint('Airports','airports_cityId_fkey'); 
   
  }
};
