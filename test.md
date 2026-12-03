# Ejercicio 1
curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Plaza del olivo","superficieM2":200, "sector":"Este"}'

# Ejercicio 2
curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas/ID_PLAZA_1/avisos" \
  -H 'Content-Type: application/json' \
  -d '{"descripcion":"Farola averiada","prioridad":1, "ubicacion":Junto al olivo"}'

curl -fsS -X PATCH "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas/ID_PLAZA_1/avisos" \
  -H 'Content-Type: application/json' \
  -d '{"prioridad":3}'

# Ejercicio 3

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Revisar el alumbrado", "categoria":"preventiva"}'

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Sustituir la luminaria","categoria":"correccion"}'

# Ejercicio 4
curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas/ID_PLAZA_1/avisos" \
  -H 'Content-Type: application/json' \
  -d '{"descripcion":"Iluminacion intermitente","prioridad":2, "ubicacion":Acceso peatonal"}'

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/avisos/ID_AVISO_1/medidas" \
  -H 'Content-Type: application/json' \
  -d '{"medidaId":ID_MEDIDA_1, "observacion":"Comprobar el resultado (Junto al olivo)"}'

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/avisos/ID_AVISO_1/medidas" \
  -H 'Content-Type: application/json' \
  -d '{"medidaId":ID_MEDIDA_2,"observacion":"Registrar la actuacion (Junto al olivo)" }'

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/avisos/ID_AVISO_2/medidas" \
  -H 'Content-Type: application/json' \
  -d '{"medidaId":ID_MEDIDA_1,"observacion":"Comprobar la segunda zona (Acceso peatonal)" }'

# Ejercicio 

curl -fsS -X POST "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Plaza de la fuente","superficieM2":140}'

curl -fsS -X GET "https://0b1hkkh8qf.execute-api.us-east-1.amazonaws.com/plazas?minimo=200"


