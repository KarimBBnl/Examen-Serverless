import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

export const TABLA_MEDIDAS = new Table({
  name: process.env.TABLA_MEDIDAS_CORRECTIVAS,
  documentClient: db,
  partitionKey: { name: 'ID', type: 'number' }
});

export const TABLA_AVISO_MEDIDA = new Table({
  name: process.env.TABLA_AVISO_MEDIDA,
  documentClient: db,
  partitionKey: { name: 'ID_AVISO', type: 'number' },
  sortKey: { name: 'ID_MEDIDA', type: 'number' },
  indexes: {
    PorMedida: {
      type: 'global',
      partitionKey: { name: 'ID_MEDIDA', type: 'number' },
      sortKey: { name: 'ID_AVISO', type: 'number' }
    }
  }
});

export const MODELO_MEDIDA = new Entity({
  name: 'MedidaCorrectiva',
  table: TABLA_MEDIDAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('ID'),
    nombre: string().savedAs('NOMBRE')
  })
});

export const MODELO_AVISO_MEDIDA = new Entity({
  name: 'AvisoMedida',
  table: TABLA_AVISO_MEDIDA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    avisoId: number().key().savedAs('ID_AVISO'),
    medidaId: number().key().savedAs('ID_MEDIDA'),
    estado: string().savedAs('ESTADO')
  })
});
