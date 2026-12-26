'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Flights', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      flightNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: {
            msg: "Flight number cannot be empty"
          },
          len: {
            args: [1, 10],
            msg: "Flight number must be between 1 and 10 characters"
          }
        }
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        validate:{
        notEmpty: true,
        len: {
          args: [1, 100],
          msg: "Flight name must be between 1 and 100 characters"
        }
      }

      },
      price: {
        type: Sequelize.INTEGER,
        allowNull: false,
        validate: {
          isInt: {
            msg: "Price must be an integer"
          },
          min: {
            args: [1],
            msg: "Price must be a positive integer"
          }
        }
      },
      boardingGate: {
        type: Sequelize.STRING,
        allowNull: true
      },
      totalSeats: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      airplaneId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      departureAirportId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      arrivalAirportId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      departureTime: {
        type: Sequelize.DATE,
        allowNull: false
      },
      arrivalTime: {
        type: Sequelize.DATE,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Flights');
  }
};