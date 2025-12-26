'use client';

import React, { useState } from 'react';
import OrderModal from '../components/OrderModal';
import ProductCard from '../components/ProductCard';
import NameModal from '../components/NameModal';
import {
  AppBar,
  Toolbar,
  Typography,
  Tabs,
  Tab,
  Box,
  Grid,
  Button,
  Container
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
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('customerName') || '');
  const [openNameModal, setOpenNameModal] = useState(() => !localStorage.getItem('customerName'));

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const totalOrderValue = cart.reduce((total, product) => total + product.price, 0);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setCart([]);
    setObservation('');
    setOpenModal(false);
  };

  const handleConfirmOrder = () => {
    const message = observation ? `Pedido confirmado! Total: R$ ${totalOrderValue.toFixed(2)}\nObservação: ${observation}` : `Pedido confirmado! Total: R$ ${totalOrderValue.toFixed(2)}`;
    alert(message);
    setCart([]);
    setObservation('');
    setOpenModal(false);
  };

  const handleSaveName = () => {
    if (customerName.trim()) {
      localStorage.setItem('customerName', customerName);
      setOpenNameModal(false);
    }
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
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </Grid>
        </Box>
      </Container>
      <NameModal
        open={openNameModal}
        customerName={customerName}
        onNameChange={setCustomerName}
        onSave={handleSaveName}
      />
      <OrderModal
        open={openModal}
        onClose={handleCloseModal}
        onConfirm={handleConfirmOrder}
        cart={cart}
        total={totalOrderValue}
        observation={observation}
        onObservationChange={setObservation}
      />
    </>
  );
}
