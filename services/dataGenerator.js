import fs from 'fs';
import { faker } from '@faker-js/faker/locale/en_IN';

const CATEGORIES = ['Food', 'Shopping', 'Rent', 'Salary', 'Utilities', 'Entertainment', 'Travel', 'Others'];
const TYPES = ['Credit', 'Debit'];
const USERS = ['user_1', 'user_2', 'user_3'];

function generateTransactions(numPerUser = 150) {
  let transactions = [];
  let txnId = 1;
  USERS.forEach(userId => {
    let balance = faker.number.int({ min: 10000, max: 50000 });
    for (let i = 0; i < numPerUser; i++) {
      const date = faker.date.between({ from: '2025-01-01', to: '2025-10-05' });
      const category = faker.helpers.arrayElement(CATEGORIES);
      let amount = (category === 'Salary') ? faker.number.int({ min: 20000, max: 100000 }) : faker.number.int({ min: 100, max: 5000 });
      const type = (category === 'Salary') ? 'Credit' : faker.helpers.arrayElement(TYPES);
      let description = faker.lorem.words(5);
      if (description.toLowerCase().includes('upi')) {
        description = `UPI payment to ${faker.company.name()}`;
      }

      if (type === 'Debit') {
        balance -= amount;
      } else {
        balance += amount;
      }
      balance = Math.max(balance, 0);

      transactions.push({
        id: `txn_${txnId}`,
        userId,
        date: date.toISOString().split('T')[0],
        description,
        amount,
        type,
        category,
        balance
      });
      txnId++;
    }
  });
  return transactions;
}

const txns = generateTransactions();
fs.writeFileSync('./data/transactions.json', JSON.stringify(txns, null, 2));
console.log(`Generated ${txns.length} transactions.`);