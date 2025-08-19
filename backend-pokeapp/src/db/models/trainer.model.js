/**
 * @typedef {object} Trainer
 * @property {string} name - The trainer's first name.
 * @property {string} lastName - The trainer's last name.
 * @property {string} phone - The trainer's phone number.
 * @property {number} gymBadges - The number of gym badges obtained by the trainer.
 */

class Trainer {
  /**
   * @param {string} name
   * @param {string} lastName
   * @param {string} phone
   * @param {number} gymBadges
   */
  constructor(name, lastName, phone, gymBadges) {
    this.name = name;
    this.lastName = lastName;
    this.phone = phone;
    this.gymBadges = gymBadges;
  }
}

module.exports = { Trainer };