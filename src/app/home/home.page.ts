import { Component, ElementRef, AfterViewInit, QueryList, ViewChildren, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonGrid, IonRow, IonCol, IonItem, IonList, IonHeader, IonModal } from '@ionic/angular/standalone';
import { HeaderComponent } from '../core/header/header.component';
import { CardComponent } from '../core/card/card.component';
import { FooterComponent } from '../core/footer/footer.component';
import { CartService } from '../services/cartservice';
import { Router } from '@angular/router';
import { CartItem } from '../services/cartservice';

declare var Swiper: any;

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonContent, HeaderComponent, CardComponent, FooterComponent, IonGrid, IonRow, IonCol, IonModal],
})
export class HomePage implements AfterViewInit {

  underlineLeft = 0;
  underlineWidth = 0;
  private readonly scrollCalibration = 32;

  @ViewChildren('catBtn') catButtons!: QueryList<ElementRef>;
  @ViewChildren('catSection') catSections!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('pageContent', { static: false, read: IonContent }) pageContent!: IonContent;
  @ViewChild('categoryBarRef', { static: false }) categoryBarRef!: ElementRef<HTMLDivElement>;
  @ViewChild('categoryTrack', { static: false }) categoryTrack!: ElementRef<HTMLDivElement>;

  private catSwiper: any;

  isCartOpen = false;
  cartItems: CartItem[] = [];
  activeCat: string | null = null;

  categories = [
    { name: 'Burgers' },
    { name: 'Chicken' },
    { name: 'Wraps' },
    { name: 'Fries' },
    { name: 'Light Eats' },
    { name: 'Drinks' },
    { name: 'Pasta' },
    { name: 'Sweet Treats' },
    { name: 'Hot Beverages' },
    { name: 'Cheers' },
    { name: 'Dips' }
  ];

  products = [
    // Beef Burgers
    {
      title: 'Shroom Melt',
      description: 'American Cheese Slice, Shroom Sauce, Lettuce & a Little Touch of Honey Mustard',
      category: 'Burgers',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Burger 1.jpg',
    },
    {
      title: 'Philly Cheesesteak',
      description: 'American Cheese Slice, Garlic Mayo Sauce, Grilled Vegetables (Mushrooms, Onions, Capsicum) & a Touch of Honey Mustard',
      category: 'Burgers',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Burger 2.jpg',
    },
    {
      title: 'Salsa Jalapeno',
      description: 'American Cheese Slice, Salsa Sauce, Cheese Sauce, Nachos, Jalapenos & Lettuce',
      category: 'Burgers',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Burger 3.jpg',
    },
    {
      title: 'Meg Classic',
      description: 'Signature Black Bun, American Cheese Slice, Secret Meg Sauce, Grilled Onions, Pickles & Lettuce',
      category: 'Burgers',
      price: 'Rs. 829.00',
      image: 'assets/Menu/Burger 4.jpg',
    },
    {
      title: 'Smokehouse',
      description: 'American Cheese Slice, Secret Meg Sauce, Smokey BBQ Sauce, Pastrami, Onion Rings & Lettuce',
      category: 'Burgers',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Burger 5.jpg',
    },

    // Chicken Burgers
    {
      title: 'Parmesan',
      description: 'House Fried Patty, Melted Cheese Over Patty, in House Marinara Sauce & Basil Mayo',
      category: 'Chicken',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Chicken 1.jpg',
    },
    {
      title: 'Flaming Hot',
      description: 'House Fried Patty, American Cheese Slice, Chipotle Sauce, Jalapenos, Lettuce & Cheesy Sauce',
      category: 'Chicken',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Chicken 2.jpg',
    },
    {
      title: 'Chicken Fillet',
      description: 'House Fried Patty, American Cheese Slice, Tangy Sriracha Sauce & Lettuce',
      category: 'Chicken',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Chicken 3.jpg',
    },
    {
      title: 'Southern Fried',
      description: 'House Fried Thigh Patty, Chipotle Sauce, Lettuce & a Touch of Honey Mustard',
      category: 'Chicken',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Chicken 4.jpg',
    },
    {
      title: 'Tangy Mustard',
      description: 'Some cool Tangy and a mustard taste',
      category: 'Chicken',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Chicken 5.jpg',
    },

    // Wraps
    {
      title: 'Chipotle Wrap',
      description: 'Tortilla Bread, Fries, Jalapenos, Lettuce, Filled With Chipotle Sauce',
      category: 'Wraps',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Wrap 1.jpg',
    },
    {
      title: 'Garlic Mayo Wrap',
      description: 'Tortilla Bread, in House Garlic Sauce, Lettuce, Pickles, Red Cabbage & Onions',
      category: 'Wraps',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Wrap 2.jpg',
    },
    {
      title: 'Honey Mustard',
      description: 'Tortilla Bread, in House Honey Mustard, Lettuce, Pickles, Red Cabbage & Onions',
      category: 'Wraps',
      price: 'Rs. 799.00',
      image: 'assets/Menu/Wrap 3.jpg',
    },

    // Light Eats
    {
      title: 'Nachos',
      description: '',
      category: 'Light Eats',
      price: 'Rs. 549.00',
      image: 'assets/Menu/Light 1.jpg',
    },
    {
      title: 'Chicken Tenders',
      description: '',
      category: 'Light Eats',
      price: 'Rs. 499.00',
      image: 'assets/Menu/Light 2.jpg',
    },
    {
      title: 'Peri Peri Strips',
      description: '',
      category: 'Light Eats',
      price: 'Rs. 549.00',
      image: 'assets/Menu/Light 3.jpg',
    },

    // Fries
    {
      title: 'Chicken Loaded Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 699.00',
      image: 'assets/Menu/Fries 1.jpg',
    },
    {
      title: 'Curly Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 459.00',
      image: 'assets/Menu/Fries 2.jpg',
    },
    {
      title: 'Flaming Hot Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 349.00',
      image: 'assets/Menu/Fries 3.jpg',
    },
    {
      title: 'Salted Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 299.00',
      image: 'assets/Menu/Fries 4.jpg',
    },
    {
      title: 'Beefy Loaded Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 699.00',
      image: 'assets/Menu/Fries 5.jpg',
    },
    {
      title: 'Shroom Fries',
      description: '',
      category: 'Fries',
      price: 'Rs. 399.00',
      image: 'assets/Menu/Fries 6.jpg',
    },

    // Pasta
    {
      title: 'Fettuccine Alfredo',
      description: '',
      category: 'Pasta',
      price: 'Rs. 1,099.00',
      image: 'assets/Menu/Pasta.jpg',
    },

    // Drinks
    { title: 'Choco Shake', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 1.jpg' },
    { title: 'Caramel Frappe', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 2.jpg' },
    { title: 'Coco Pineapple', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 3.jpg' },
    { title: 'Iced Mocha', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 4.jpg' },
    { title: 'Vanilla Shake', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 5.jpg' },
    { title: 'Oreo Shake', description: '', category: 'Drinks', price: 'Rs. 549.00', image: 'assets/Menu/Iced 6.png' },

    // Hot Beverages
    { title: 'Cappuccino', description: '', category: 'Hot Beverages', price: 'Rs. 299.00', image: 'assets/Menu/Hot 1.jpg' },
    { title: 'Caramel Latte', description: '', category: 'Hot Beverages', price: 'Rs. 299.00', image: 'assets/Menu/Hot 2.jpg' },
    { title: 'Hot Chocolate', description: '', category: 'Hot Beverages', price: 'Rs. 349.00', image: 'assets/Menu/Hot 3.jpg' },
    { title: 'Cardamom Tea', description: '', category: 'Hot Beverages', price: 'Rs. 299.00', image: 'assets/Menu/Hot 4.jpg' },
    { title: 'Green Tea', description: '', category: 'Hot Beverages', price: 'Rs. 299.00', image: 'assets/Menu/Hot 5.jpg' },
    { title: 'Americano', description: '', category: 'Hot Beverages', price: 'Rs. 299.00', image: 'assets/Menu/Hot 6.jpg' },

    // Sweet Treats
    {
      title: 'Matilda Cake',
      description: 'The core of the cake is a rich, deep chocolate flavor, often described as intensely satisfying',
      category: 'Sweet Treats',
      price: 'Rs. 699.00',
      image: 'assets/Menu/Sweet.jpg',
    },

    // Cheers
    { title: 'Electric Blue', description: '', category: 'Cheers', price: 'Rs. 349.00', image: 'assets/Menu/Cheer 1.jpg' },
    { title: 'Purple Heaven', description: '', category: 'Cheers', price: 'Rs. 349.00', image: 'assets/Menu/Cheer 2.jpg' },
    { title: 'Green Apple', description: '', category: 'Cheers', price: 'Rs. 349.00', image: 'assets/Menu/Cheer 3.png' },
    { title: 'Mint Margarita', description: '', category: 'Cheers', price: 'Rs. 399.00', image: 'assets/Menu/Cheer 4.png' },
    { title: 'Soft Drink', description: '', category: 'Cheers', price: 'Rs. 149.00', image: 'assets/Menu/Cheer 5.png' },
    { title: 'Mineral Water', description: '', category: 'Cheers', price: 'Rs. 99.00', image: 'assets/Menu/Cheer 6.jpg' },
    { title: 'Lychee Licious', description: '', category: 'Cheers', price: 'Rs. 299.00', image: 'assets/Menu/Cheer 7.jpg' },
    { title: 'Fresh Lime', description: '', category: 'Cheers', price: 'Rs. 249.00', image: 'assets/Menu/Cheer 8.jpg' },
    { title: 'Peachy Chills', description: '', category: 'Cheers', price: 'Rs. 349.00', image: 'assets/Menu/Cheer 9.jpg' },

    // Dips
    { title: 'Garlic Mayo', description: '', category: 'Dips', price: 'Rs. 100.00', image: 'assets/Menu/dip 1.jpg' },
    { title: 'Honey Mustard', description: '', category: 'Dips', price: 'Rs. 100.00', image: 'assets/Menu/dip 2.jpg' },
    { title: 'Meg Sauce', description: '', category: 'Dips', price: 'Rs. 100.00', image: 'assets/Menu/dip 3.jpg' },
    { title: 'Sriracha', description: '', category: 'Dips', price: 'Rs. 100.00', image: 'assets/Menu/dip 4.jpg' },
    { title: 'Chipotle', description: '', category: 'Dips', price: 'Rs. 100.00', image: 'assets/Menu/dip 5.jpg' },
    { title: 'BBQ', description: '', category: 'Dips', price: 'Rs. 149.00', image: 'assets/Menu/dip 6.jpg' },
  ];

  constructor(public cartService: CartService, private router: Router) { }
  ngAfterViewInit() {
    new Swiper('.mySwiper', {
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
    });

    // Horizontal categories swiper
    this.catSwiper = new Swiper('.catSwiper', {
      slidesPerView: 8,
      spaceBetween: 24,
      centeredSlides: false,
      freeMode: true,
      slideToClickedSlide: true,
      observer: true,
      observeParents: true,
      watchSlidesProgress: true,
      watchSlidesVisibility: true,
      // Responsive views for smaller screens
      breakpoints: {
        0: { slidesPerView: 3, spaceBetween: 12 },
        480: { slidesPerView: 4, spaceBetween: 16 },
        640: { slidesPerView: 5, spaceBetween: 16 },
        768: { slidesPerView: 6, spaceBetween: 20 },
        1024: { slidesPerView: 8, spaceBetween: 24 },
      },
    });

    // Keep underline aligned after swiper finishes movement or layout changes
    if (this.catSwiper && typeof this.catSwiper.on === 'function') {
      this.catSwiper.on('slideChangeTransitionEnd', () => {
        const idx = this.categories.findIndex(c => c.name === this.activeCat);
        if (idx >= 0) this.updateUnderline(idx);
      });
      this.catSwiper.on('resize', () => {
        const idx = this.categories.findIndex(c => c.name === this.activeCat);
        if (idx >= 0) this.updateUnderline(idx);
      });
      // Keep underline glued to active button while swiping/dragging
      this.catSwiper.on('setTranslate', () => {
        const idx = this.categories.findIndex(c => c.name === this.activeCat);
        if (idx >= 0) this.updateUnderline(idx);
      });
    }

    // Initial underline position to the first category (or the active one if set)
    setTimeout(() => {
      const idx = this.activeCat ? this.categories.findIndex(c => c.name === this.activeCat) : 0;
      if (idx >= 0) this.updateUnderline(idx);
    }, 0);
  }



  onCategoryClick(cat: { name: string }, index: number) {
    this.activeCat = cat.name;
    this.updateUnderline(index);
    setTimeout(() => this.scrollToCategory(cat.name), 0);
    setTimeout(() => this.centerActiveCategory(index), 0);
  }

  updateUnderline(index: number) {
    const btn = this.catButtons.toArray()[index].nativeElement as HTMLElement;
    const track = this.categoryTrack?.nativeElement as HTMLElement | undefined;
    if (track) {
      const trackRect = track.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      this.underlineLeft = btnRect.left - trackRect.left;
      this.underlineWidth = btnRect.width;
    } else {
      this.underlineLeft = btn.offsetLeft;
      this.underlineWidth = btn.offsetWidth;
    }
  }

  get filteredProducts() {
    return this.activeCat ? this.products.filter(p => p.category === this.activeCat) : this.products;
  }

  productsByCategory(categoryName: string) {
    return this.products.filter(p => p.category === categoryName);
  }

  private async scrollToCategory(categoryName: string) {
    if (!this.pageContent) return;
    const sections = this.catSections.toArray();
    const targetRef = sections.find(ref => ref.nativeElement.dataset['category'] === categoryName);
    if (!targetRef) return;

    const headerH = (document.getElementById('appHeader')?.offsetHeight || 0) +
      (document.getElementById('categoryBar')?.offsetHeight || 0);
    const y = Math.max(0, targetRef.nativeElement.offsetTop - headerH - this.scrollCalibration);
    this.pageContent.scrollToPoint(0, y, 400);
  }

  onContentScroll(ev: any) {
    const scrollTop: number = ev?.detail?.scrollTop ?? 0;
    const headerH = (document.getElementById('appHeader')?.offsetHeight || 0) +
      (document.getElementById('categoryBar')?.offsetHeight || 0);
    const markerY = scrollTop + headerH + this.scrollCalibration;

    const sections = this.catSections?.toArray().map(ref => ref.nativeElement) ?? [];
    if (!sections.length) return;

    let currentCategory = sections[0].dataset['category'] || '';
    for (const sec of sections) {
      if (markerY >= sec.offsetTop) {
        currentCategory = sec.dataset['category'] || currentCategory;
      } else {
        break;
      }
    }

    if (currentCategory && this.activeCat !== currentCategory) {
      this.activeCat = currentCategory;
      const idx = this.categories.findIndex(c => c.name === currentCategory);
      if (idx >= 0) {
        this.updateUnderline(idx);
        // Always keep the active tab visible in the swiper on any screen size
        this.centerActiveCategory(idx);
      }
    }
  }

  private centerActiveCategory(index: number) {
    if (this.catSwiper) {
      // Slide so that the target is brought into view; freeMode keeps it smooth
      this.catSwiper.slideTo(index, 300);
      // After movement, recompute underline position with layout frame
      setTimeout(() => this.updateUnderline(index), 0);
      return;
    }
    // Fallback if swiper not available
    const container = this.categoryBarRef?.nativeElement;
    const btn = this.catButtons?.toArray()[index]?.nativeElement as HTMLElement | undefined;
    if (!container || !btn) return;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const targetLeft = container.scrollLeft + (btnRect.left - containerRect.left) - (containerRect.width - btnRect.width) / 2;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const clamped = Math.max(0, Math.min(targetLeft, maxScroll));
    container.scrollTo({ left: clamped, behavior: 'smooth' });
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
    if (this.isCartOpen) {
      this.cartItems = this.cartService.getItems();
    }
  }

  goToCheckout() {
    // Close modal first, then navigate for a smooth transition
    this.isCartOpen = false;
    setTimeout(() => this.router.navigate(['/checkout']), 200);
  }

  handleAddToCart(item: CartItem) {
    this.cartService.addToCart(item);
    // Update local view and open the cart modal so the user sees the change
    this.cartItems = this.cartService.getItems();
    this.isCartOpen = true;
  }

  increaseQty(item: CartItem) {
    this.cartService.updateQuantity(item, item.quantity + 1);
    this.cartItems = this.cartService.getItems();
  }

  decreaseQty(item: CartItem) {
    this.cartService.updateQuantity(item, item.quantity - 1);
    this.cartItems = this.cartService.getItems();
  }

  clearCart() {
    this.cartService.clearCart();
    this.cartItems = this.cartService.getItems();
  }

  private parsePrice(value: string): number {
    // Example: "Rs. 1,099.00" → "1099.00"
    const cleaned = (value || '')
      .replace(/Rs\./gi, '')   // remove "Rs."
      .replace(/,/g, '')       // remove commas
      .trim();

    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }


  get subtotal(): number {
    return this.cartItems.reduce((sum, it) => sum + this.parsePrice(it.price) * (it.quantity || 0), 0);
  }
  get deliveryCharges(): number {
    return this.cartItems.length ? 100 : 0;
  }

  get grandTotal(): number {
    return this.subtotal + this.deliveryCharges;
  }

  getDescription(title: string): string {
    const p = this.products.find(pr => pr.title === title);
    return p?.description || '';
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item);
    this.cartItems = this.cartService.getItems();
  }
}