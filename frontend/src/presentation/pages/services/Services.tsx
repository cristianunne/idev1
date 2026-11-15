import React from 'react'
import { Box, Text, Table } from "@chakra-ui/react";
import { ContentLayout } from '../../components/ContentLayout'

const items = [
  { id: 1, name: "Laptop", category: "https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox", price: 999.99, name2: "Laptop", category2: "Electronics", price2: 999.99 },
  { id: 2, name: "Coffee Maker", category: "Home Appliances", price: 49.99, name2: "Laptop", category2: "Electronics", price2: 999.99 },
  { id: 3, name: "Desk Chair", category: "Furniture", price: 150.0, name2: "Laptop", category2: "Electronics", price2: 999.99 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 799.99, name2: "Laptop", category2: "Electronics", price2: 999.99 },
  { id: 5, name: "Headphones", category: "Accessories", price: 199.99, name2: "Laptop", category2: "Electronics", price2: 999.99 },
]

const Services = () => {
    return (

        <ContentLayout>

            <Text fontSize="2xl" fontWeight="bold">
                Bienvenido Servicios
            </Text>
            <Box padding="4" backgroundColor="black" marginTop="2rem">
                <Table.Root size="sm" striped>
                    <Table.Header>
                        <Table.Row bg={"purple.700"} fontWeight={'bold'}>
                            <Table.ColumnHeader fontWeight={'bold'}>Nombre</Table.ColumnHeader>
                            <Table.ColumnHeader fontWeight={'bold'} textAlign="center">Url</Table.ColumnHeader>
                            <Table.ColumnHeader fontWeight={'bold'} textAlign="center">Descripción</Table.ColumnHeader>
                            <Table.ColumnHeader fontWeight={'bold'} textAlign="center">Usuario</Table.ColumnHeader>
                            <Table.ColumnHeader fontWeight={'bold'} textAlign="center">Creado</Table.ColumnHeader>
                            <Table.ColumnHeader fontWeight={'bold'} textAlign="center">Modificado</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {items.map((item) => (
                            <Table.Row key={item.id}>
                                <Table.Cell>{item.name}</Table.Cell>
                                <Table.Cell textAlign="start" color="deepskyblue">{item.category}</Table.Cell>
                                <Table.Cell textAlign="center">{item.price}</Table.Cell>
                                <Table.Cell textAlign="center">{item.name2}</Table.Cell>
                                <Table.Cell textAlign="center">{item.category2}</Table.Cell>
                                <Table.Cell textAlign="center">{item.price2}</Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>

            </Box>

        </ContentLayout>
    )
}

export default Services