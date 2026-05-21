import { Paper, Typography, Box, Button, Chip } from "@mui/material";

export default function Card({
  name,
  desc,
  price,
  discount,
  image,
  category,
  stock,
  onBuy,
}) {
  return (
    <Paper elevation={3} sx={{ borderRadius: 3 }}>
      <Box
        component="img"
        src={image ? `${image}?auto=format&fit=crop&w=400&q=80` : ""}
        alt={name}
        sx={{
          width: "100%",
          height: 180,
          objectFit: "cover",
        }}
      />
      <Box p={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6">{name}</Typography>
          {discount > 0 && (
            <Typography variant="body2" color="success.main">
              {discount}% OFF
            </Typography>
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {desc}
        </Typography>

        <Box display="flex" gap={1} flexWrap="wrap" mb={2}>
          {category && <Chip size="small" label={category} />}
          {stock !== undefined && <Chip size="small" label={`${stock} in stock`} />}
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          {/* <Button variant="contained" fullWidth onClick={onBuy}>
          Add to Cart
          </Button> */}
          <Button variant="contained" fullWidth onClick={onBuy}>   
            Add to Cart - ₹{price}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
