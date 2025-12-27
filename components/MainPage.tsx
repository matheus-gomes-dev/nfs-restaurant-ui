'use client';

import React, { useState } from 'react';
import OrderModal from './OrderModal';
import ProductCard from './ProductCard';
import NameModal from './NameModal';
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
import { setCookie } from 'cookies-next';
import WelcomeModal from './WelcomeModal';
import { ToastContainer, toast } from 'react-toastify';
import OrderReceivedModal from './OrderReceivedModal';
import { Product } from '@/types/products';
import _get from 'lodash/get';

interface MainPageProps {
  customerName: string | null;
  products: Record<string, Product[]>;
}

const categories = [
  { label: 'Lanches', value: 'lanches', id: '1' },
  { label: 'Açaí', value: 'açaí', id: '2' },
  { label: 'Bebidas', value: 'bebidas', id: '3' },
];

export default function MainPage({ customerName, products }: MainPageProps) {
  const [tabValue, setTabValue] = useState(0);
  const [cart, setCart] = useState<Product[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [observation, setObservation] = useState('');
  const [customerNameState, setCustomerName] = useState(customerName || '');
  const [openNameModal, setOpenNameModal] = useState(!customerName);
  const [openWelcomeModal, setOpenWelcomeModal] = useState(!!customerName);
  const [openOrderReceivedModal, setOpenOrderReceivedModal] = useState(false);
  const [loadingOrder, setLoadingOrder] = useState(false);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const addToCart = (product: Product) => {
    toast.success("Item adicionado!", {
      autoClose: 1500,
      position: "top-right",
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      theme: "dark",
      style: {
        position: 'relative',
        top: '60px',
      }
    });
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

  const handleConfirmOrder = async () => {
    setLoadingOrder(true);
    try {
      await fetch('https://nfs-api.onrender.com/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: customerNameState,
          comment: observation,
          items: cart.map((product) => (product.id)),
        }),
      })
      setLoadingOrder(false);
      setCart([]);
      setObservation('');
      setOpenModal(false);
      setOpenOrderReceivedModal(true);
    } catch (error) {
      setLoadingOrder(false);
      toast.error("Erro ao enviar o pedido!", {
        autoClose: 1500,
        position: "top-right",
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "dark",
        style: {
          position: 'relative',
          top: '60px',
        }
      });
      console.error('Error submitting order:', error);
    }
  };

  const handleSaveName = () => {
    if (customerNameState.trim()) {
      setCookie('customerName', customerNameState, { path: '/' });
      setOpenNameModal(false);
      setOpenWelcomeModal(true);
    }
  };

  const currentCategory = categories[tabValue].value;

  return (
    <>
      <AppBar position="sticky">
        <Toolbar className='bg-gray-800'>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} color="white">
            Cardápio
          </Typography>
          {totalOrderValue > 0 && (
            <Button
              variant="contained"
              color="primary"
              onClick={handleOpenModal}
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
            indicatorColor="primary"
            textColor="secondary"
          >
            {categories.map((category, index) => (
              <Tab
                key={`category-${category.id}`}
                label={category.label}
                value={index}
              />
            ))}
          </Tabs>
        </Box>
        <Box sx={{ mt: 2 }} className='mb-8'>
          <Grid container spacing={2}>
            {_get(products, [currentCategory], []).map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </Grid>
        </Box>
      </Container>
      <NameModal
        open={openNameModal}
        customerName={customerNameState}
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
        loading={loadingOrder}
      />
      <WelcomeModal
        open={openWelcomeModal}
        customerName={customerNameState}
        onClose={() => setOpenWelcomeModal(false)}
      />
      <OrderReceivedModal
        open={openOrderReceivedModal}
        customerName={customerNameState}
        onClose={() => setOpenOrderReceivedModal(false)}
      />
      <ToastContainer />
    </>
  );
}
