'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Divider
} from '@mui/material';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <div style={{ width: '100%' }}>
      <Card>
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" color="secondary">
            {product.name}
          </Typography>
          <Divider />
          <Box className="mt-4" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" color="secondary">
                {product.description}
              </Typography>
              <Typography variant="h6" color="primary">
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
            color="primary"
            fullWidth
            sx={{ mt: 1 }}
            onClick={() => onAdd(product)}
          >
            Adicionar ao Pedido
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductCard;