'use client';

import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Tabs,
  Tab,
  Box,
  Card,
  CardContent,
  Button,
  Grid,
  Container,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const categories = [
  { label: 'Lanches', value: 'main' },
  { label: 'Bebidas', value: 'drinks' },
  { label: 'Sobremesas', value: 'desserts' },
];

const products: Record<string, Product[]> = {
  main: [
    { id: 1, name: 'Tapioca Presunto e Queijo', description: 'Tapioca na manteiga recheada com presunto e queijo', price: 12.00, image: 'https://via.placeholder.com/300x140?text=Frango+Grelhado' },
    { id: 2, name: 'Tapioca com Ovo', description: 'Macarrão com molho de carne', price: 20.00, image: 'https://via.placeholder.com/300x140?text=Macarrao+Bolonhesa' },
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
  const [openModal, setOpenModal] = useState(false);
  const [observation, setObservation] = useState('');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
    alert(`${product.name} adicionado ao pedido!`);
  };

  const totalOrderValue = cart.reduce((total, product) => total + product.price, 0);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleConfirmOrder = () => {
    const message = observation ? `Pedido confirmado! Total: R$ ${totalOrderValue.toFixed(2)}\nObservação: ${observation}` : `Pedido confirmado! Total: R$ ${totalOrderValue.toFixed(2)}`;
    alert(message);
    setCart([]);
    setObservation('');
    setOpenModal(false);
  };

  const currentCategory = categories[tabValue].value;

  return (
    <>
      <AppBar position="sticky">
        <Toolbar className='bg-gray-800'>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Cardápio
          </Typography>
          {totalOrderValue > 0 && (
            <Button
              variant="contained"
              onClick={handleOpenModal}
              sx={{ backgroundColor: '#27B14C' }}
            >
              Pedir (R$ {totalOrderValue.toFixed(2)})
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 2 }}>
        <div className='flex items-center justify-center'>
          <Image src="/nfs-logo-removebg.png" alt="NFS Logo" width={200} height={200} />
        </div>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="categorias do cardápio"
            variant="scrollable"
            scrollButtons="auto"
            slotProps={{
              indicator: {
                style: {
                  backgroundColor: 'oklch(0.21 0.034 264.665)',
                }
              },
            }}
          >
            {categories.map((category, index) => (
              <Tab
                key={category.value}
                label={category.label}
                value={index}
                style={{ color: 'oklch(0.21 0.034 264.665)' }}
              />
            ))}
          </Tabs>
        </Box>
        <Box sx={{ mt: 2 }} className='mb-8'>
          <Grid container spacing={2}>
            {products[currentCategory].map((product) => (
              <div key={product.id} style={{ width: '100%' }}>
                <Card>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {product.name}
                    </Typography>
                    <Divider />
                    <Box className="mt-4" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          {product.description}
                        </Typography>
                        <Typography variant="h6" color="text.secondary">
                          R$ {product.price.toFixed(2)}
                        </Typography>
                      </Box>
                      <Box sx={{ ml: 2 }}>
                        <Image
                          src="/tapioca-presunto-queijo.jpeg"
                          alt={product.name}
                          width={100}
                          height={60}
                          className='rounded-md'
                        />
                      </Box>
                    </Box>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{ mt: 1, backgroundColor: '#27B14C' }}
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
      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>Resumo do Pedido</DialogTitle>
        <Divider />
        <DialogContent>
          {cart.map((product, index) => (
            <Typography key={index} variant="body2">
              • {product.name}: R$ {product.price.toFixed(2)}
            </Typography>
          ))}
          <Typography variant="h6" sx={{ mt: 2 }}>
            Total: R$ {totalOrderValue.toFixed(2)}
          </Typography>
          <TextField
            label="Observações (opcional)"
            multiline
            rows={3}
            fullWidth
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }} className='mb-4'>
          <Button
            onClick={handleCloseModal}
            variant="contained"
            sx={{ mt: 1, backgroundColor: '#FFFFFF', color: '#000000' }}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleConfirmOrder}
            variant="contained"
            sx={{ mt: 1, backgroundColor: '#27B14C' }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
