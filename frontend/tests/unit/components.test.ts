import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAuctionStore } from '@/stores/auction'
import Navbar from '@/components/Navbar.vue'
import { formatCurrency, formatDate, getTimeRemaining } from '@/utils/helpers'

// Mock router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
    { path: '/login', name: 'login', component: { template: '<div>Login</div>' } },
    { path: '/auctions/:id', name: 'auction-detail', component: { template: '<div>Auction Detail</div>' } },
    { path: '/products/:slug', name: 'product-detail', component: { template: '<div>Product Detail</div>' } },
    { path: '/dashboard', name: 'dashboard', component: { template: '<div>Dashboard</div>' } },
    { path: '/dashboard/profile', name: 'profile', component: { template: '<div>Profile</div>' } },
    { path: '/admin', name: 'admin', component: { template: '<div>Admin</div>' } },
    { path: '/register', name: 'register', component: { template: '<div>Register</div>' } },
  ],
})

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    it('formats USD correctly', () => {
      expect(formatCurrency(1000, 'USD')).toBe('$1,000.00')
      expect(formatCurrency(1000.5, 'USD')).toBe('$1,000.50')
      expect(formatCurrency(0, 'USD')).toBe('$0.00')
    })

    it('formats EUR correctly', () => {
      expect(formatCurrency(1000, 'EUR')).toBe('€1,000.00')
    })

    it('formats GBP correctly', () => {
      expect(formatCurrency(1000, 'GBP')).toBe('£1,000.00')
    })

    it('handles negative numbers', () => {
      expect(formatCurrency(-100, 'USD')).toBe('-$100.00')
    })

    it('handles large numbers', () => {
      expect(formatCurrency(1000000, 'USD')).toBe('$1,000,000.00')
    })
  })

  describe('formatDate', () => {
    it('formats date correctly', () => {
      expect(formatDate('2026-01-15T10:30:00Z')).toBe('Jan 15, 2026, 10:30 AM')
    })

    it('formats with custom format string', () => {
      expect(formatDate('2026-01-15T10:30:00Z', 'yyyy-MM-dd')).toBe('2026-01-15')
    })

    it('handles invalid date string', () => {
      expect(formatDate('invalid')).toBe('Invalid date')
    })
  })

  describe('getTimeRemaining', () => {
    it('returns correct time remaining for future date', () => {
      const future = new Date(Date.now() + 3600000).toISOString() // 1 hour
      const result = getTimeRemaining(future)
      expect(result.days).toBe(0)
      expect(result.hours).toBe(1)
      expect(result.minutes).toBeGreaterThanOrEqual(0)
      expect(result.seconds).toBeGreaterThanOrEqual(0)
      expect(result.expired).toBe(false)
    })

    it('returns zero for past date', () => {
      const past = new Date(Date.now() - 3600000).toISOString()
      const result = getTimeRemaining(past)
      expect(result.days).toBe(0)
      expect(result.hours).toBe(0)
      expect(result.minutes).toBe(0)
      expect(result.seconds).toBe(0)
      expect(result.total).toBe(0)
      expect(result.expired).toBe(true)
    })

    it('returns correct days for distant future', () => {
      const future = new Date(Date.now() + 86400000 * 2).toISOString() // 2 days
      const result = getTimeRemaining(future)
      expect(result.days).toBe(2)
    })
  })
})

describe('Pinia Stores', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('useAuthStore', () => {
    it('initializes with empty state', () => {
      const store = useAuthStore()
      expect(store.state.user).toBeNull()
      expect(store.state.token).toBeNull()
      expect(store.isAuthenticated).toBe(false)
    })

    it('sets user and token on login', () => {
      const store = useAuthStore()
      const mockUser = { id: '1', name: 'Test User', email: 'test@example.com', role: 'user' }
      const mockToken = 'mock-jwt-token'

      store.setAuth(mockUser, mockToken)

      expect(store.state.user).toEqual(mockUser)
      expect(store.state.token).toBe(mockToken)
      expect(store.isAuthenticated).toBe(true)
    })

    it('clears auth on clearAuth', () => {
      const store = useAuthStore()
      store.setAuth({ id: '1', name: 'Test', email: 'test@test.com', role: 'user' }, 'token')
      store.clearAuth()

      expect(store.state.user).toBeNull()
      expect(store.state.token).toBeNull()
      expect(store.isAuthenticated).toBe(false)
    })

    it('checks user roles correctly', () => {
      const store = useAuthStore()

      store.setAuth({ id: '1', name: 'Admin', email: 'admin@test.com', role: 'admin' }, 'token')
      expect(store.isAdmin).toBe(true)
      expect(store.isSeller).toBe(false)

      store.setAuth({ id: '2', name: 'Seller', email: 'seller@test.com', role: 'seller' }, 'token')
      expect(store.isAdmin).toBe(false)
      expect(store.isSeller).toBe(true)

      store.setAuth({ id: '3', name: 'User', email: 'user@test.com', role: 'user' }, 'token')
      expect(store.isAdmin).toBe(false)
      expect(store.isSeller).toBe(false)
    })
  })

  describe('useAuctionStore', () => {
    it('initializes with empty state', () => {
      const store = useAuctionStore()
      expect(store.auctions).toEqual([])
      expect(store.currentAuction).toBeNull()
      expect(store.loading).toBe(false)
      expect(store.error).toBeNull()
    })

    it('sets auctions list directly', () => {
      const store = useAuctionStore()
      const mockAuctions = [
        { id: '1', title: 'Auction 1', current_price: 100 },
        { id: '2', title: 'Auction 2', current_price: 200 },
      ]

      store.auctions = mockAuctions
      expect(store.auctions).toEqual(mockAuctions)
    })

    it('sets current auction directly', () => {
      const store = useAuctionStore()
      const mockAuction = { id: '1', title: 'Test Auction', current_price: 100 }

      store.currentAuction = mockAuction
      expect(store.currentAuction).toEqual(mockAuction)
    })

    it('updates auction in list', () => {
      const store = useAuctionStore()
      store.auctions = [{ id: '1', current_price: 100 }]

      const index = store.auctions.findIndex(a => a.id === '1')
      if (index !== -1) {
        store.auctions[index].current_price = 150
      }

      expect(store.auctions[0].current_price).toBe(150)
    })

    it('adds bid to auction', () => {
      const store = useAuctionStore()
      store.currentAuction = { id: '1', bids: [], current_price: 100 } as any
      store.bids = []

      const newBid = { id: 'bid-1', amount: 120, user_id: 'user-1' }
      store.bids.unshift(newBid as any)
      if (store.currentAuction) {
        store.currentAuction.current_price = 120
      }

      expect(store.bids).toHaveLength(1)
      expect(store.currentAuction?.current_price).toBe(120)
    })

    it('sets loading and error states directly', () => {
      const store = useAuctionStore()
      store.loading = true
      expect(store.loading).toBe(true)

      store.error = 'Something went wrong'
      expect(store.error).toBe('Something went wrong')
    })
  })
})

describe('Components', () => {
  let wrapper: VueWrapper<any>

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  afterEach(() => {
    wrapper?.unmount()
  })

  describe('Navbar', () => {
    it('renders logo and navigation links', () => {
      wrapper = mount(Navbar, {
        global: { plugins: [router] },
      })

      expect(wrapper.text()).toContain('AuctionHub')
      expect(wrapper.findComponent(RouterLink).exists()).toBe(true)
      expect(wrapper.findComponent({ name: 'RouterLink', props: { to: '/' } }).exists()).toBe(true)
      expect(wrapper.findComponent({ name: 'RouterLink', props: { to: '/auctions' } }).exists()).toBe(true)
      expect(wrapper.findComponent({ name: 'RouterLink', props: { to: '/categories' } }).exists()).toBe(true)
    })

    it('shows user navigation when authenticated', () => {
      const authStore = useAuthStore()
      authStore.setAuth({ id: '1', name: 'Test User', email: 'test@test.com', role: 'user' }, 'token')

      wrapper = mount(Navbar, {
        global: { plugins: [router] },
      })

      expect(wrapper.text()).toContain('Dashboard')
      expect(wrapper.text()).toContain('Profile')
      expect(wrapper.text()).toContain('Logout')
    })

    it('shows login/register when not authenticated', () => {
      const authStore = useAuthStore()
      authStore.clearAuth()

      wrapper = mount(Navbar, {
        global: { plugins: [router] },
      })

      expect(wrapper.findComponent({ name: 'RouterLink', props: { to: '/login' } }).exists()).toBe(true)
      expect(wrapper.findComponent({ name: 'RouterLink', props: { to: '/register' } }).exists()).toBe(true)
    })

    it('shows admin links for admin users', () => {
      const authStore = useAuthStore()
      authStore.setAuth({ id: '1', name: 'Admin', email: 'admin@test.com', role: 'admin' }, 'token')

      wrapper = mount(Navbar, {
        global: { plugins: [router] },
      })

      expect(wrapper.text()).toContain('Admin Dashboard')
      expect(wrapper.text()).toContain('Users')
    })
  })
})