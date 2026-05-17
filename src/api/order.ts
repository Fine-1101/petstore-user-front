import request from './request'

export interface LineItem {
  lineNum: number
  itemId: string
  itemName: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Order {
  orderId: number
  username: string
  orderDate: string
  shipAddress1: string
  shipAddress2: string
  shipCity: string
  shipState: string
  shipZip: string
  shipCountry: string
  billAddress1: string
  billAddress2: string
  billCity: string
  billState: string
  billZip: string
  billCountry: string
  courier: string
  totalPrice: number
  billToFirstName: string
  billToLastName: string
  shipToFirstName: string
  shipToLastName: string
  creditCard: string
  expiryDate: string
  cardType: string
  status: string
  lineItems: LineItem[]
}

export interface OrderSummary {
  orderId: number
  orderDate: string
  totalPrice: number
  status: string
  itemCount: number
}

export interface CreateOrderData {
  shipAddress1: string
  shipAddress2?: string
  shipCity: string
  shipState: string
  shipZip: string
  shipCountry: string
  billAddress1: string
  billAddress2?: string
  billCity: string
  billState: string
  billZip: string
  billCountry: string
  cardType: string
  creditCard: string
  expiryDate: string
}

export function createOrder(data: CreateOrderData) {
  return request<{ orderId: number; orderDate: string; totalPrice: number; status: string; itemCount: number }>({
    url: '/orders',
    method: 'post',
    data
  })
}

export function getOrderList() {
  return request<OrderSummary[]>({
    url: '/orders',
    method: 'get'
  })
}

export function getOrderDetail(orderId: number) {
  return request<Order>({
    url: `/orders/${orderId}`,
    method: 'get'
  })
}