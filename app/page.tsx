'use client';

import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Tabs, Tab, Box, Card, CardContent, Button, Grid, Container, Row } from '@mui/material';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const categories = [
  { label: 'Pratos Principais', value: 'main' },
  { label: 'Bebidas', value: 'drinks' },
  { label: 'Sobremesas', value: 'desserts' },
];

const products: Record<string, Product[]> = {
  main: [
    { id: 1, name: 'Frango Grelhado', description: 'Frango grelhado com legumes', price: 25.00, image: 'https://via.placeholder.com/300x140?text=Frango+Grelhado' },
    { id: 2, name: 'Macarrão à Bolonhesa', description: 'Macarrão com molho de carne', price: 20.00, image: 'https://via.placeholder.com/300x140?text=Macarrao+Bolonhesa' },
  ],
  drinks: [
    { id: 3, name: 'Refrigerante', description: 'Coca-Cola 350ml', price: 5.00, image: 'https://via.placeholder.com/300x140?text=Refrigerante' },
    { id: 4, name: 'Suco Natural', description: 'Suco de laranja', price: 7.00, image: 'https://via.placeholder.com/300x140?text=Suco+Natural' },
  ],
  desserts: [
    { id: 5, name: 'Pudim', description: 'Pudim de leite', price: 10.00, image: 'https://via.placeholder.com/300x140?text=Pudim' },
    { id: 6, name: 'Sorvete', description: 'Sorvete de baunilha', price: 8.00, image: 'https://via.placeholder.com/300x140?text=Sorvete' },
  ],
};

export default function Home() {
  const [tabValue, setTabValue] = useState(0);
  const [cart, setCart] = useState<Product[]>([]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
    alert(`${product.name} adicionado ao pedido!`);
  };

  const currentCategory = categories[tabValue].value;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            NFS Restaurant
          </Typography>
          <Typography variant="body1">
            Itens no pedido: {cart.length}
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Cardápio
        </Typography>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="categorias do cardápio"
            variant="scrollable"
            scrollButtons="auto"
          >
            {categories.map((category, index) => (
              <Tab key={category.value} label={category.label} value={index} />
            ))}
          </Tabs>
        </Box>
        <Box sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            {products[currentCategory].map((product) => (
              <div key={product.id} style={{ width: '100%' }}>
                <Card>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {product.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {product.description}
                    </Typography>
                    <Typography variant="h6" color="primary">
                      R$ {product.price.toFixed(2)}
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      sx={{ mt: 1 }}
                      onClick={() => addToCart(product)}
                    >
                      Adicionar ao Pedido
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </Grid>
        </Box>
      </Container>
    </>
  );
}
