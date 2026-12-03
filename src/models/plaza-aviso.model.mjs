import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

export const TABLA_PLAZAS = new Table({
  name: process.env.TABLA_PLAZAS,
  documentClient: db,
  partitionKey: { name: 'ID', type: 'number' }
});

export const TABLA_AVISOS = new Table({
  name: process.env.TABLA_AVISOS,
  documentClient: db,
  partitionKey: { name: 'ID', type: 'number' },
  indexes: {
    PorPlaza: {
      type: 'global',
      partitionKey: { name: 'ID_PLAZA', type: 'number' },
      sortKey: { name: 'ID', type: 'number' }
    }
  }
});

export const MODELO_PLAZA = new Entity({
  name: 'Plaza',
  table: TABLA_PLAZAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('ID'),
    nombre: string().savedAs('NOMBRE'),
    superficieM2: number().savedAs('SUPERFICIE_M2')
  })
});

export const MODELO_AVISO = new Entity({
  name: 'Aviso',
  table: TABLA_AVISOS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    plazaId: number().savedAs('ID_PLAZA')
  })
});
