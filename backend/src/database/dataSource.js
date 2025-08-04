const { DataSource } = require('typeorm');
const path = require('path');

let dataSource = null;

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'thiago12',
  database: process.env.DB_NAME || 'reciclagem',
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [
    path.join(__dirname, '../models/*.js')
  ],
  migrations: [
    path.join(__dirname, './migrations/*.js')
  ],
  subscribers: [],
});

async function getDataSource() {
  if (!dataSource || !dataSource.isInitialized) {
    dataSource = AppDataSource;
    await dataSource.initialize();
  }
  return dataSource;
}

module.exports = { AppDataSource, getDataSource };