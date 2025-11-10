// ===== TRANSLATION STRINGS =====
const translations = {
    ru: {
        main: 'Главная',
        catalog: 'Каталог',
        cart: 'Корзина',
        contacts: 'Контакты',
        profile: 'Профиль',
        login: 'Вход',
        logout: 'Выход',
        addToCart: 'Добавить в корзину',
        removeFromCart: 'Удалить',
        viewAll: 'Смотреть все →',
        categories: 'Категории',
        price: 'Цена',
        stock: 'На складе',
        quantity: 'Количество',
        subtotal: 'Подтоговая сумма',
        shipping: 'Доставка',
        total: 'Итого',
        checkout: 'Оформить заказ',
        welcome: 'Добавро пожаловать в Artel',
        description: 'Лучшая бытовая техника по выгодным ценам',
        emptyCart: 'Корзина пуста',
        goToCatalog: 'Перейти в каталог',
        register: 'Зарегистрироваться',
        loginAccount: 'Вход в аккаунт',
        password: 'Пароль',
        email: 'Email',
        name: 'Имя',
        address: 'Адрес',
        phone: 'Телефон',
        successOrder: 'Заказ успешно создан!',
        tvs: 'Телевизоры',
        refrigerators: 'Холодильники',
        washers: 'Стиральные машины',
        stoves: 'Плиты',
        allProducts: 'Все товары',
        applyFilter: 'Применить',
        from: 'От',
        to: 'До',
        sortBy: 'Сортировка',
        byPopularity: 'По популярности',
        byPriceLow: 'По цене: дешевле',
        byPriceHigh: 'По цене: дороже',
        newest: 'Новинки',
        categoriesTitle: 'Категории',
        priceFilter: 'Цена',
        aboutCompany: 'О компании',
        contactsTitle: 'Контакты',
        socialMedia: 'Социальные сети',
        allRightsReserved: 'Все права защищены',
        addProduct: 'Добавить товар',
        editProduct: 'Редактировать',
        deleteProduct: 'Удалить',
        productName: 'Название',
        brand: 'Бренд',
        category: 'Категория',
        quantityStock: 'Количество на складе',
        imageUrl: 'URL изображения',
        rating: 'Рейтинг',
        saveProduct: 'Сохранить товар',
        dashboardTitle: 'Панель управления',
        totalProducts: 'Всего товаров',
        totalOrders: 'Всего заказов',
        activeUsers: 'Активные пользователи',
        revenue: 'Выручка',
        usersManagement: 'Управление пользователями',
        userId: 'ID',
        userName: 'Имя',
        registrationDate: 'Дата регистрации',
        ordersCount: 'Заказов',
        allTools: 'Все товары'
    },
    en: {
        main: 'Home',
        catalog: 'Catalog',
        cart: 'Cart',
        contacts: 'Contacts',
        profile: 'Profile',
        login: 'Login',
        logout: 'Logout',
        addToCart: 'Add to Cart',
        removeFromCart: 'Remove',
        viewAll: 'View All →',
        categories: 'Categories',
        price: 'Price',
        stock: 'In Stock',
        quantity: 'Quantity',
        subtotal: 'Subtotal',
        shipping: 'Shipping',
        total: 'Total',
        checkout: 'Checkout',
        welcome: 'Welcome to Artel',
        description: 'Best home appliances at great prices',
        emptyCart: 'Cart is empty',
        goToCatalog: 'Go to Catalog',
        register: 'Sign Up',
        loginAccount: 'Login to Account',
        password: 'Password',
        email: 'Email',
        name: 'Name',
        address: 'Address',
        phone: 'Phone',
        successOrder: 'Order created successfully!',
        tvs: 'Televisions',
        refrigerators: 'Refrigerators',
        washers: 'Washing Machines',
        stoves: 'Stoves',
        allProducts: 'All Products',
        applyFilter: 'Apply',
        from: 'From',
        to: 'To',
        sortBy: 'Sort by',
        byPopularity: 'By Popularity',
        byPriceLow: 'Price: Low to High',
        byPriceHigh: 'Price: High to Low',
        newest: 'Newest',
        categoriesTitle: 'Categories',
        priceFilter: 'Price',
        aboutCompany: 'About Company',
        contactsTitle: 'Contacts',
        socialMedia: 'Social Media',
        allRightsReserved: 'All rights reserved',
        addProduct: 'Add Product',
        editProduct: 'Edit',
        deleteProduct: 'Delete',
        productName: 'Product Name',
        brand: 'Brand',
        category: 'Category',
        quantityStock: 'Stock Quantity',
        imageUrl: 'Image URL',
        rating: 'Rating (0-5)',
        saveProduct: 'Save Product',
        dashboardTitle: 'Dashboard',
        totalProducts: 'Total Products',
        totalOrders: 'Total Orders',
        activeUsers: 'Active Users',
        revenue: 'Revenue',
        usersManagement: 'User Management',
        userId: 'ID',
        userName: 'Name',
        registrationDate: 'Registration Date',
        ordersCount: 'Orders',
        allTools: 'All Products'
    }
};

// ===== PRODUCT DATABASE =====
const products = [
    {
        id: 1,
        name: 'Televizor Shivaki NFCH900 43″ Google Tv Full HD',
        brand: 'Shivaki',
        category: 'tv',
        price: 85000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-54-26.webp',
        stock: 15,
        rating: 4.5,
        specs: {
            'Диагональ': '43 дюймов',
            'Разрешение': 'Full HD (1920x1080)',
            'Тип матрицы': 'IPS',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '2 входа',
            'USB': '1 вход',
            'Встроенные динамики': 'Да, 2x5W',
            'Вес': '6 кг',
            'Размеры': '960 x 560 x 80 мм'
        }
    },
    {
        id: 2,
        name: 'Televizor Shivaki NHCH900 32″ Google Tv HD',
        brand: 'Shivaki',
        category: 'tv',
        price: 68000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-15-06.webp',
        stock: 12,
        rating: 4.3,
        specs: {
            'Диагональ': '32 дюймов',
            'Разрешение': 'HD (1366x768)',
            'Тип матрицы': 'LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '2 входа',
            'USB': '1 вход',
            'Встроенные динамики': 'Да, 2x3W',
            'Вес': '4 кг',
            'Размеры': '720 x 450 x 70 мм'
        }
    },
    {
        id: 3,
        name: 'Televizor Shivaki NUCH900 75″ UHD Android Tv',
        brand: 'Shivaki',
        category: 'tv',
        price: 320000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-01-14.webp',
        stock: 5,
        rating: 4.8,
        specs: {
            'Диагональ': '75 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Android TV 10',
            'HDMI': '3 входа (HDMI 2.1)',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x20W',
            'Вес': '25 кг',
            'Размеры': '1685 x 965 x 85 мм',
            'HDR': 'Поддерживает HDR10, HLG'
        }
    },
    {
        id: 4,
        name: 'Televizor Shivaki NUCH900 65″ UHD Android Tv',
        brand: 'Shivaki',
        category: 'tv',
        price: 280000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-01-31.webp',
        stock: 8,
        rating: 4.7,
        specs: {
            'Диагональ': '65 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Android TV 10',
            'HDMI': '3 входа (HDMI 2.1)',
            'USB': '2 ��хода',
            'Встроенные динамики': 'Да, 2x16W',
            'Вес': '18 кг',
            'Размеры': '1460 x 840 x 85 мм'
        }
    },
    {
        id: 5,
        name: 'Televizor Shivaki NUCH900 55″ UHD Android Tv',
        brand: 'Shivaki',
        category: 'tv',
        price: 240000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-02-04.webp',
        stock: 10,
        rating: 4.6,
        specs: {
            'Диагональ': '55 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Android TV 10',
            'HDMI': '3 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x12W',
            'Вес': '14 кг',
            'Размеры': '1235 x 730 x 85 мм'
        }
    },
    {
        id: 6,
        name: 'Televizor Shivaki NUCH900 43″ UHD Android Tv',
        brand: 'Shivaki',
        category: 'tv',
        price: 180000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2025-04-24.09-02-30.webp',
        stock: 18,
        rating: 4.5,
        specs: {
            'Диагональ': '43 дюймов',
            'Разрешени��': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Android TV 10',
            'HDMI': '2 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x8W',
            'Вес': '9 кг',
            'Размеры': '965 x 570 x 80 мм'
        }
    },
    {
        id: 7,
        name: 'Televizor Artel Prime Edition MQ9700 55″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 350000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1-on.2024-12-18.09-21-41.webp',
        stock: 7,
        rating: 4.9,
        specs: {
            'Диагональ': '55 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'IPS LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '4 входа (HDMI 2.1)',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x15W с Dolby Atmos',
            'Вес': '16 кг',
            'Ра��меры': '1235 x 730 x 85 мм',
            'Особенности': 'Quantum Dot технология, 144Hz'
        }
    },
    {
        id: 8,
        name: 'Televizor Artel Prime Edition MQ9700 65″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 420000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1-on.2024-12-18.09-21-47.webp',
        stock: 6,
        rating: 4.9,
        specs: {
            'Диагональ': '65 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'IPS LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '4 входа (HDMI 2.1)',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x20W с Dolby Atmos',
            'Вес': '20 кг',
            'Размеры': '1460 x 840 x 85 мм',
            'Особенности': 'Quantum Dot технология, 144Hz'
        }
    },
    {
        id: 9,
        name: 'Televizor Artel Prime Edition MQ9700 75″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 500000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1-on.2024-12-18.09-21-53.webp',
        stock: 4,
        rating: 5.0,
        specs: {
            'Диагональ': '75 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'IPS LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '4 входа (HDMI 2.1)',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x25W с Dolby Atmos',
            'Вес': '28 кг',
            'Размеры': '1685 x 965 x 85 мм',
            'Особенности': 'Quantum Dot технология, 144Hz, Mini LED'
        }
    },
    {
        id: 10,
        name: 'Televizor Artel AU20K 65″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 300000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-02-06.08-28-00.webp',
        stock: 9,
        rating: 4.7,
        specs: {
            'Диагональ': '65 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '3 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x12W',
            'Вес': '19 кг',
            'Размеры': '1460 x 840 x 85 мм'
        }
    },
    {
        id: 11,
        name: 'Televizor Artel AU20K 55″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 260000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-02-06.08-28-00.webp',
        stock: 11,
        rating: 4.6,
        specs: {
            'Диагональ': '55 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '3 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x10W',
            'Вес': '15 кг',
            'Размеры': '1235 x 730 x 85 мм'
        }
    },
    {
        id: 12,
        name: 'Televizor Artel AU20K 50″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 230000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-02-06.08-28-00.webp',
        stock: 14,
        rating: 4.5,
        specs: {
            'Диагональ': '50 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '3 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x8W',
            'Вес': '13 кг',
            'Размеры': '1120 x 660 x 80 мм'
        }
    },
    {
        id: 13,
        name: 'Televizor Shivaki S32KH5000 32″ Standart HD',
        brand: 'Shivaki',
        category: 'tv',
        price: 55000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-11-15.06-40-46.webp',
        stock: 20,
        rating: 4.2,
        specs: {
            'Диагональ': '32 дюймов',
            'Разрешение': 'HD (1366x768)',
            'Тип матрицы': 'LED',
            'Частота обновления': '60Hz',
            'HDMI': '2 входа',
            'USB': '1 вход',
            'Встроенные динамики': 'Да, 2x5W',
            'Вес': '4.5 кг',
            'Размеры': '720 x 450 x 70 мм'
        }
    },
    {
        id: 14,
        name: 'Televizor Shivaki US50H3501 50″ Google Tv UHD',
        brand: 'Shivaki',
        category: 'tv',
        price: 210000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-10-15.13-03-33.webp',
        stock: 13,
        rating: 4.4,
        specs: {
            'Диагональ': '50 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '3 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x10W',
            'Вес': '12 кг',
            'Размеры': '1120 x 660 x 80 мм'
        }
    },
    {
        id: 15,
        name: 'Televizor Shivaki US43H3501 43″ Google Tv UHD',
        brand: 'Shivaki',
        category: 'tv',
        price: 170000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1.2024-10-15.12-36-58.webp',
        stock: 16,
        rating: 4.3,
        specs: {
            'Диагональ': '43 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '2 входа',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x8W',
            'Вес': '8.5 кг',
            'Размеры': '965 x 570 x 80 мм'
        }
    },
    {
        id: 16,
        name: 'Televizor Shivaki US43H3403 43″ Google Tv Full HD',
        brand: 'Shivaki',
        category: 'tv',
        price: 95000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/2.2024-10-15.12-20-06.webp',
        stock: 17,
        rating: 4.2,
        specs: {
            'Диагональ': '43 дюймов',
            'Разрешение': 'Full HD (1920x1080)',
            'Тип матрицы': 'IPS LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '2 входа',
            'USB': '1 вход',
            'Встроенные динамики': 'Да, 2x5W',
            'Вес': '6.5 кг',
            'Размеры': '960 x 560 x 80 мм'
        }
    },
    {
        id: 17,
        name: 'Televizor Artel MU8700 75″ Google Tv UHD',
        brand: 'Artel',
        category: 'tv',
        price: 480000,
        image: 'https://artelelectronics-new.s3.amazonaws.com/1-on.2025-04-05.09-27-43.webp',
        stock: 5,
        rating: 4.8,
        specs: {
            'Диагональ': '75 дюймов',
            'Разрешение': '4K UHD (3840x2160)',
            'Тип матрицы': 'VA LED',
            'Частота обновления': '60Hz',
            'ОС': 'Google TV',
            'HDMI': '4 входа (HDMI 2.1)',
            'USB': '2 входа',
            'Встроенные динамики': 'Да, 2x20W',
            'Вес': '26 кг',
            'Размеры': '1685 x 965 x 85 мм'
        }
    },
    {
        id: 18,
        name: 'Холодильник Artel ARD-3810 No Frost',
        brand: 'Artel',
        category: 'refrigerator',
        price: 450000,
        image: 'https://via.placeholder.com/300?text=Холодильник+Artel',
        stock: 8,
        rating: 4.6,
        specs: {
            'Объем': '380 литров',
            'Морозилка': '120 литров',
            'Энергоклассность': 'A++',
            'No Frost': 'Да',
            'Компрессор': 'Инвертор',
            'Гарантия': '5 лет',
            'Вес': '85 кг',
            'Размеры': '70 x 180 x 65 см'
        }
    },
    {
        id: 19,
        name: 'Холодильник Shivaki HR-330R',
        brand: 'Shivaki',
        category: 'refrigerator',
        price: 320000,
        image: 'https://via.placeholder.com/300?text=Холодильник+Shivaki',
        stock: 12,
        rating: 4.4,
        specs: {
            'Объем': '330 литров',
            'Морозилка': '110 литров',
            'Энергоклассность': 'A+',
            'No Frost': 'Да',
            'Компрессор': 'Линейный',
            'Гарантия': '2 года',
            'Вес': '75 кг',
            'Размеры': '65 x 175 x 60 см'
        }
    },
    {
        id: 20,
        name: 'Стиральная машина Artel WM-8000 8kg',
        brand: 'Artel',
        category: 'washer',
        price: 380000,
        image: 'https://via.placeholder.com/300?text=Стирал��ная+машина+Artel',
        stock: 10,
        rating: 4.7,
        specs: {
            'Загрузка': '8 кг',
            'Программ': '15 режимов',
            'Макс. скорость': '1400 об/мин',
            'Энергоклассность': 'A',
            'Влажность': '52%',
            'Шум': '72 дБ',
            'Гарантия': '5 лет',
            'Размеры': '60 x 85 x 55 см'
        }
    },
    {
        id: 21,
        name: 'Стиральная машина Shivaki SWM-6080S',
        brand: 'Shivaki',
        category: 'washer',
        price: 280000,
        image: 'https://via.placeholder.com/300?text=Стиральная+машина+Shivaki',
        stock: 15,
        rating: 4.3,
        specs: {
            'Загрузка': '6 кг',
            'Программ': '12 режимов',
            'Макс. скорость': '1200 об/мин',
            'Энергоклассность': 'A+',
            'Влажность': '54%',
            'Шум': '75 дБ',
            'Гарантия': '3 года',
            'Размеры': '60 x 85 x 55 см'
        }
    },
    {
        id: 22,
        name: 'Электрическая плита Artel EP-6040S',
        brand: 'Artel',
        category: 'stove',
        price: 220000,
        image: 'https://via.placeholder.com/300?text=Плита+Artel',
        stock: 7,
        rating: 4.5,
        specs: {
            'Тип': 'Электрическая',
            'Конфорки': '4 конфорки',
            'Мощность': '7.0 кВт',
            'Духовка': 'Да, 65 л',
            'Управление': 'Механическое',
            'Размеры': '60 x 85 x 60 см',
            'Вес': '45 кг',
            'Гарантия': '2 года'
        }
    },
    {
        id: 23,
        name: 'Газовая плита Shivaki GS-5000G',
        brand: 'Shivaki',
        category: 'stove',
        price: 180000,
        image: 'https://via.placeholder.com/300?text=Газовая+плит��+Shivaki',
        stock: 9,
        rating: 4.2,
        specs: {
            'Тип': 'Газовая',
            'Конфорки': '4 конфорки',
            'Мощность': '6.5 кВт',
            'Духовка': 'Да, 60 л',
            'Управление': 'Механическое',
            'Размеры': '60 x 82 x 60 см',
            'Вес': '50 кг',
            'Гарантия': '2 года'
        }
    }
];

// ===== STATE MANAGEMENT =====
let currentLanguage = localStorage.getItem('language') || 'ru';
let isDarkTheme = localStorage.getItem('theme') === 'dark';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];
let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadProductsFromStorage();
    initializeTheme();
    initializeLanguage();
    initializeAuth();
    createProductDetailModal();
    setupEventListeners();
    renderContent();
});

function loadProductsFromStorage() {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
        try {
            const parsed = JSON.parse(storedProducts);
            if (Array.isArray(parsed) && parsed.length > 0) {
                products = parsed;
            }
        } catch (e) {
            console.log('Using default products');
        }
    }
}

// ===== THEME MANAGEMENT =====
function initializeTheme() {
    if (isDarkTheme) {
        document.body.classList.add('dark-theme');
        updateThemeIcon();
    }
}

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    if (icon) {
        icon.textContent = isDarkTheme ? '🌙' : '☀️';
    }
}

// ===== LANGUAGE MANAGEMENT =====
function initializeLanguage() {
    updateLanguageDisplay();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ru' ? 'en' : 'ru';
    localStorage.setItem('language', currentLanguage);
    updateLanguageDisplay();
    updatePageContent();

    // Re-render admin panel if on admin page
    if (window.location.pathname.includes('admin.html')) {
        setTimeout(() => {
            const activeSection = document.querySelector('.admin-section.active');
            if (activeSection) {
                if (activeSection.id === 'products') renderAdminProducts();
                if (activeSection.id === 'users') renderAdminUsers();
                if (activeSection.id === 'orders') renderAdminOrders();
            }
            updateAdminPanelText();
        }, 100);
    }
}

function updateLanguageDisplay() {
    const langBtn = document.querySelector('.lang-text');
    const langFlag = document.querySelector('.lang-flag');
    if (langBtn) langBtn.textContent = currentLanguage.toUpperCase();
    if (langFlag) langFlag.textContent = currentLanguage === 'ru' ? '🇷🇺' : '🇬🇧';
}

function t(key) {
    return translations[currentLanguage][key] || translations.ru[key] || key;
}

function updatePageContent() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });

    // Update all static text on the page
    updateAllPageText();
    renderContent();
    updateAuthUI();
}

function updateAllPageText() {
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = ['main', 'catalog', 'cart', 'contacts', 'profile'];
    navLinks.forEach((link, i) => {
        if (navTexts[i]) {
            const translated = t(navTexts[i]);
            if (link.textContent.trim()) link.textContent = translated;
        }
    });

    // Update sidebar titles and buttons
    document.querySelectorAll('.sidebar-title').forEach(el => {
        if (el.textContent.includes('Категория') || el.textContent.includes('Categor')) {
            el.textContent = t('categoriesTitle');
        } else if (el.textContent.includes('Цена') || el.textContent.includes('Price')) {
            el.textContent = t('priceFilter');
        }
    });

    // Update buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.dataset.category === 'all' && !btn.textContent.includes('✓')) {
            btn.textContent = t('allProducts');
        }
    });

    // Update section titles
    if (document.querySelector('.catalog-title')) {
        document.querySelector('.catalog-title').textContent = t('catalog');
    }

    if (document.querySelector('.page-title')) {
        document.querySelector('.page-title').textContent = t('cart');
    }

    // Update sort options
    const sortSelect = document.getElementById('sortBy');
    if (sortSelect) {
        const options = sortSelect.querySelectorAll('option');
        if (options[0]) options[0].textContent = t('byPopularity');
        if (options[1]) options[1].textContent = t('byPriceLow');
        if (options[2]) options[2].textContent = t('byPriceHigh');
        if (options[3]) options[3].textContent = t('newest');
    }

    // Update price filter placeholders
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    if (minPrice) minPrice.placeholder = t('from');
    if (maxPrice) maxPrice.placeholder = t('to');

    // Update apply button
    const applyBtn = document.getElementById('applyPrice');
    if (applyBtn) applyBtn.textContent = t('applyFilter');
}

// ===== AUTHENTICATION =====
function initializeAuth() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const registerToggle = document.getElementById('registerToggle');
    const backToLogin = document.getElementById('backToLogin');
    const profileBtn = document.getElementById('profileBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (registerToggle) {
        registerToggle.addEventListener('click', () => {
            document.getElementById('loginForm').parentElement.classList.add('hidden');
            document.getElementById('registerCard').classList.remove('hidden');
        });
    }

    if (backToLogin) {
        backToLogin.addEventListener('click', () => {
            document.getElementById('loginForm').parentElement.classList.remove('hidden');
            document.getElementById('registerCard').classList.add('hidden');
        });
    }

    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            if (currentUser) {
                showProfileMenu();
            } else {
                window.location.href = 'login.html';
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    updateAuthUI();
}

function handleLogin(e) {
    e.preventDefault();
    const login = document.getElementById('loginInput').value;
    const password = document.getElementById('passwordInput').value;

    // Demo credentials
    if (login === 'admin@artel' && password === 'admin123') {
        currentUser = {
            id: 'admin1',
            name: 'Admin',
            email: 'admin@artel',
            role: 'admin'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        window.location.href = 'admin.html';
    } else if (login === 'user@artel' && password === 'user123') {
        currentUser = {
            id: 'user1',
            name: 'User',
            email: 'user@artel',
            role: 'user'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        window.location.href = 'index.html';
    } else {
        alert('Неверны�� учетные данные / Invalid credentials');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;

    if (password !== passwordConfirm) {
        alert('Пароли не совпадают / Passwords do not match');
        return;
    }

    currentUser = {
        id: 'user' + Date.now(),
        name: name,
        email: email,
        role: 'user'
    };

    const newUser = {
        ...currentUser,
        registrationDate: new Date().toLocaleDateString()
    };

    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    window.location.href = 'index.html';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    cart = [];
    localStorage.removeItem('cart');
    updateAuthUI();
    window.location.href = 'index.html';
}

function showProfileMenu() {
    const menu = document.createElement('div');
    menu.className = 'profile-menu';
    menu.innerHTML = `
        <div style="position: absolute; top: 100%; right: 0; background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-md); min-width: 200px; z-index: 2000; box-shadow: var(--shadow-lg); overflow: hidden;">
            <div style="padding: 1rem; border-bottom: 1px solid var(--color-border); font-weight: 600;">
                ${currentUser.name}
            </div>
            ${currentUser.role === 'admin' ? `
                <button style="width: 100%; padding: 0.75rem 1rem; background: none; border: none; text-align: left; cursor: pointer; border-bottom: 1px solid var(--color-border);" onclick="window.location.href='admin.html'">
                    👨‍💼 Admin Panel
                </button>
            ` : ''}
            <button style="width: 100%; padding: 0.75rem 1rem; background: none; border: none; text-align: left; cursor: pointer; color: var(--color-error);" onclick="logout()">
                🚪 ${t('logout')}
            </button>
        </div>
    `;

    const profileBtn = document.getElementById('profileBtn');
    const existing = document.querySelector('.profile-menu');
    if (existing) existing.remove();

    if (profileBtn && profileBtn.parentElement) {
        profileBtn.parentElement.style.position = 'relative';
        profileBtn.parentElement.appendChild(menu);
    }

    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.header-controls')) {
                document.querySelector('.profile-menu')?.remove();
            }
        }, { once: true });
    }, 0);
}

function updateAuthUI() {
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.textContent = currentUser ? (currentUser.role === 'admin' ? '👤 Admin' : '👤 ' + currentUser.name) : t('login');
    }
}

// ===== CART MANAGEMENT =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification(`${product.name} добавлен в корзину`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadges = document.querySelectorAll('.cart-badge');
    cartBadges.forEach(badge => {
        badge.textContent = cartCount;
        badge.style.display = cartCount > 0 ? 'inline' : 'none';
    });

    // Update cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        renderCartPage();
    }
}

function renderCartPage() {
    const emptyCart = document.getElementById('emptyCart');
    const cartItemsList = document.getElementById('cartItemsList');
    const summaryCard = document.getElementById('summaryCard');

    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartItemsList) cartItemsList.style.display = 'none';
        if (summaryCard) summaryCard.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemsList) cartItemsList.style.display = 'flex';
    if (summaryCard) summaryCard.style.display = 'flex';

    // Render items
    if (cartItemsList) {
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} сўм</div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-end;">
                    <div class="cart-item-total">${(item.price * item.quantity).toLocaleString()} сўм</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    // Update summary
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = document.getElementById('expressShipping')?.checked ? 2000 : 0;
    const total = subtotal + shippingCost;

    if (document.getElementById('itemsCount')) document.getElementById('itemsCount').textContent = cart.length;
    if (document.getElementById('subtotal')) document.getElementById('subtotal').textContent = subtotal.toLocaleString() + ' сўм';
    if (document.getElementById('shipping')) document.getElementById('shipping').textContent = shippingCost.toLocaleString() + ' сўм';
    if (document.getElementById('total')) document.getElementById('total').textContent = total.toLocaleString() + ' сўм';

    // Setup checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = (e) => {
            e.preventDefault();
            completeCheckout(total);
        };
    }
}

function completeCheckout(total) {
    const checkoutForm = document.getElementById('checkoutForm');
    if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        return;
    }

    const orderNumber = 'ORD-' + Date.now();
    const modal = document.getElementById('successModal');
    const orderNumberEl = document.getElementById('orderNumber');

    if (orderNumberEl) orderNumberEl.textContent = orderNumber;
    if (modal) modal.classList.remove('hidden');

    cart = [];
    localStorage.removeItem('cart');
    updateCartUI();

    setTimeout(() => {
        if (modal) modal.classList.add('hidden');
        window.location.href = 'index.html';
    }, 3000);
}

// ===== PRODUCT RENDERING =====
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 6);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function renderCatalogProducts() {
    const container = document.getElementById('catalogProducts');
    const noProducts = document.getElementById('noProducts');
    const productsCount = document.getElementById('productsCount');

    if (!container) return;

    if (filteredProducts.length === 0) {
        container.style.display = 'none';
        if (noProducts) noProducts.style.display = 'block';
        if (productsCount) productsCount.textContent = '0 ' + t('catalog');
        return;
    }

    container.style.display = 'grid';
    if (noProducts) noProducts.style.display = 'none';
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    if (productsCount) productsCount.textContent = filteredProducts.length + ' товаров';
}

function createProductCard(product) {
    return `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22300%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-size=%2220%22 fill=%22%23999%22%3EImage not available%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-info">
                <div class="product-category">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price.toLocaleString()} сўм</div>
                <div class="product-stock ${product.stock < 10 ? 'low' : ''}">
                    ${t('stock')}: ${product.stock}
                </div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                    ${t('addToCart')}
                </button>
            </div>
        </div>
    `;
}

// ===== CATALOG FILTERING =====
function setupCatalogFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const applyPriceBtn = document.getElementById('applyPrice');
    const sortSelect = document.getElementById('sortBy');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        });
    });

    if (applyPriceBtn) {
        applyPriceBtn.addEventListener('click', filterProducts);
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }
}

function filterProducts() {
    const activeCategory = document.querySelector('.category-btn.active');
    const minPrice = parseInt(document.getElementById('minPrice')?.value || 0);
    const maxPrice = parseInt(document.getElementById('maxPrice')?.value || 1000000);
    const sortBy = document.getElementById('sortBy')?.value || 'popular';

    let filtered = [...products];

    // Category filter
    if (activeCategory && activeCategory.dataset.category !== 'all') {
        filtered = filtered.filter(p => p.category === activeCategory.dataset.category);
    }

    // Price filter
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // Sorting
    switch (sortBy) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default:
            filtered.sort((a, b) => b.rating - a.rating);
    }

    filteredProducts = filtered;
    renderCatalogProducts();
}

// ===== ADMIN PANEL =====
function setupAdminPanel() {
    const sidebarBtns = document.querySelectorAll('.sidebar-btn');
    sidebarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sidebarBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const section = btn.dataset.section;
            showAdminSection(section);
        });
    });

    renderAdminDashboard();
    setupAdminProductModal();
    setupSettingsPanel();
    updateAdminPanelText();
}

function updateAdminPanelText() {
    // Update admin panel titles
    document.querySelectorAll('[data-admin-text]').forEach(el => {
        const key = el.dataset.adminText;
        el.textContent = t(key);
    });

    // Update section titles based on active section
    const dashboardTitle = document.querySelector('#dashboard .admin-title');
    const productsTitle = document.querySelector('#products .admin-title');
    const ordersTitle = document.querySelector('#orders .admin-title');
    const usersTitle = document.querySelector('#users .admin-title');

    if (dashboardTitle) dashboardTitle.textContent = t('dashboardTitle');
    if (productsTitle) productsTitle.textContent = 'Управление товарами / Product Management';
    if (ordersTitle) ordersTitle.textContent = 'Управление заказами / Order Management';
    if (usersTitle) usersTitle.textContent = t('usersManagement');
}

function showAdminSection(section) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(s => s.classList.remove('active'));
    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    if (section === 'dashboard') renderAdminDashboard();
    if (section === 'products') renderAdminProducts();
    if (section === 'orders') renderAdminOrders();
    if (section === 'users') renderAdminUsers();
}

function renderAdminDashboard() {
    const totalProductsEl = document.getElementById('totalProducts');
    const totalOrdersEl = document.getElementById('totalOrders');
    const activeUsersEl = document.getElementById('activeUsers');
    const revenueEl = document.getElementById('revenue');

    if (totalProductsEl) totalProductsEl.textContent = products.length;
    if (totalOrdersEl) totalOrdersEl.textContent = Math.floor(Math.random() * 100) + 50;
    if (activeUsersEl) activeUsersEl.textContent = registeredUsers.length + 1;
    if (revenueEl) {
        const totalRevenue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
        revenueEl.textContent = (totalRevenue / 1000).toLocaleString() + 'K';
    }
}

function renderAdminProducts() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price.toLocaleString()} сўм</td>
            <td>${product.stock}</td>
            <td style="display: flex; gap: 0.5rem;">
                <button class="btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.75rem;" onclick="editAdminProduct(${product.id})">✏️ Редактировать</button>
                <button class="btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.75rem; background-color: rgba(211, 47, 47, 0.1); color: var(--color-error);" onclick="deleteAdminProduct(${product.id})">🗑️ Удалить</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminOrders() {
    const tbody = document.getElementById('ordersTableBody');
    const orders = [
        { id: 'ORD-001', client: 'Ахмет К.', date: '2024-01-15', amount: 450000, status: 'Доставлен' },
        { id: 'ORD-002', client: 'Анна П.', date: '2024-01-14', amount: 280000, status: 'В обр��ботке' },
        { id: 'ORD-003', client: 'Айбек М.', date: '2024-01-13', amount: 720000, status: 'Отправлен' },
    ];
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.client}</td>
            <td>${order.date}</td>
            <td>${order.amount.toLocaleString()} сўм</td>
            <td>${order.status}</td>
            <td>
                <button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Просмотреть</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminUsers() {
    const tbody = document.getElementById('usersTableBody');

    if (registeredUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">Зарегистрированных пользователей нет / No registered users</td></tr>';
        return;
    }

    tbody.innerHTML = registeredUsers.map((user, index) => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.registrationDate}</td>
            <td>0</td>
            <td>
                <button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background-color: rgba(211, 47, 47, 0.1); color: var(--color-error);" onclick="deleteAdminUser('${user.id}')">🗑️ ${t('deleteProduct')}</button>
            </td>
        </tr>
    `).join('');
}

function deleteAdminUser(userId) {
    if (!confirm('Вы уверены? / Are you sure?')) return;
    registeredUsers = registeredUsers.filter(u => u.id !== userId);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    renderAdminUsers();
    showNotification('Пользователь удален / User deleted');
}

function setupSettingsPanel() {
    const settingForm = document.querySelector('.settings-form');
    if (!settingForm) return;

    const saveBtn = settingForm.querySelector('.btn-primary');
    const inputs = settingForm.querySelectorAll('.form-input');

    if (saveBtn && inputs.length > 0) {
        saveBtn.addEventListener('click', (e) => {
            e.preventDefault();

            const settings = {
                storeName: inputs[0]?.value || 'Artel',
                supportEmail: inputs[1]?.value || 'support@arteltovars.uz',
                supportPhone: inputs[2]?.value || '+998 (71) 200-00-00'
            };

            localStorage.setItem('storeSettings', JSON.stringify(settings));
            showNotification('Настройки сохранены успешно!');
        });
    }
}

function setupAdminProductModal() {
    const addProductBtn = document.getElementById('addProductBtn');
    const modal = document.getElementById('productModal');
    const closeModal = document.getElementById('closeModal');

    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            openProductFormModal(null);
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    }

    setupProductFormSubmit();
}

function openProductFormModal(productId) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const productForm = document.getElementById('productForm');
    const productIdField = document.getElementById('productId');

    if (productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        modalTitle.textContent = 'Редактировать товар';
        productIdField.value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productBrand').value = product.brand;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productRating').value = product.rating;
    } else {
        modalTitle.textContent = 'Добавить товар';
        productIdField.value = '';
        productForm.reset();
    }

    modal.classList.remove('hidden');
}

function setupProductFormSubmit() {
    const productForm = document.getElementById('productForm');
    if (!productForm) return;

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const productId = document.getElementById('productId').value;
        const name = document.getElementById('productName').value;
        const brand = document.getElementById('productBrand').value;
        const category = document.getElementById('productCategory').value;
        const price = parseInt(document.getElementById('productPrice').value);
        const stock = parseInt(document.getElementById('productStock').value);
        const image = document.getElementById('productImage').value;
        const rating = parseFloat(document.getElementById('productRating').value) || 4.5;

        if (!name || !brand || !category || !price || stock < 0 || !image) {
            showNotification('Пожалуйста, заполните все поля!');
            return;
        }

        if (productId) {
            // Edit existing product
            const productIndex = products.findIndex(p => p.id === parseInt(productId));
            if (productIndex !== -1) {
                products[productIndex] = {
                    ...products[productIndex],
                    name,
                    brand,
                    category,
                    price,
                    stock,
                    image,
                    rating
                };
                saveProductsToStorage();
                showNotification('Товар успешно обновлен!');
            }
        } else {
            // Add new product
            const newProduct = {
                id: Math.max(...products.map(p => p.id), 0) + 1,
                name,
                brand,
                category,
                price,
                stock,
                image,
                rating,
                specs: {}
            };
            products.push(newProduct);
            saveProductsToStorage();
            showNotification('Товар успешно добавлен!');
        }

        const modal = document.getElementById('productModal');
        modal.classList.add('hidden');
        productForm.reset();

        renderAdminProducts();
        renderAdminDashboard();

        // Trigger updates on other pages
        window.dispatchEvent(new Event('productsUpdated'));
    }, { once: false });
}

function editAdminProduct(productId) {
    openProductFormModal(productId);
}

function deleteAdminProduct(productId) {
    if (!confirm('Вы уверены, что хотите удалить этот товар?')) return;

    products = products.filter(p => p.id !== productId);
    saveProductsToStorage();
    showNotification('Товар успешно удален!');
    renderAdminProducts();
    renderAdminDashboard();

    // Trigger updates on other pages
    window.dispatchEvent(new Event('productsUpdated'));
}

function saveProductsToStorage() {
    localStorage.setItem('products', JSON.stringify(products));
}

// ===== EVENT SETUP =====
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Language toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // Catalog filters
    if (window.location.pathname.includes('catalog.html')) {
        setupCatalogFilters();
        window.addEventListener('productsUpdated', () => {
            filterProducts();
        });
    }

    // Home page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        window.addEventListener('productsUpdated', () => {
            renderFeaturedProducts();
        });
    }

    // Cart page
    if (window.location.pathname.includes('cart.html')) {
        setupCartPage();
    }

    // Admin panel
    if (window.location.pathname.includes('admin.html')) {
        setupAdminPanel();
    }

    // Express shipping
    const expressShipping = document.getElementById('expressShipping');
    if (expressShipping) {
        expressShipping.addEventListener('change', () => {
            updateCartUI();
            if (cart.length > 0) renderCartPage();
        });
    }
}

function setupCartPage() {
    renderCartPage();
}

// ===== CONTENT RENDERING =====
function renderContent() {
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        renderFeaturedProducts();
    } else if (window.location.pathname.includes('catalog.html')) {
        filterProducts();
    }
}

// ===== PRODUCT MODAL =====
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productDetailModal');
    if (!modal) {
        createProductDetailModal();
        return openProductModal(productId);
    }

    const modalBody = document.getElementById('productDetailBody');
    if (modalBody) {
        modalBody.innerHTML = renderProductDetail(product);
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productDetailModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function createProductDetailModal() {
    const existingModal = document.getElementById('productDetailModal');
    if (existingModal) return;

    const modal = document.createElement('div');
    modal.id = 'productDetailModal';
    modal.className = 'modal hidden';
    modal.innerHTML = `
        <div class="product-detail-modal">
            <div class="modal-header">
                <h2 id="productDetailTitle" class="modal-title">Product Details</h2>
                <button class="modal-close" onclick="closeProductModal()">&times;</button>
            </div>
            <div id="productDetailBody" class="product-detail-body">
                <!-- Content will be inserted here -->
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProductModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeProductModal();
        }
    });
}

function renderProductDetail(product) {
    const specsHtml = Object.entries(product.specs || {})
        .map(([key, value]) => `
            <div class="spec-row">
                <span class="spec-label">${key}:</span>
                <span class="spec-value">${value}</span>
            </div>
        `).join('');

    return `
        <div class="product-detail-content">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-size=%2224%22 fill=%22%23999%22%3EImage not available%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-detail-info">
                <div class="detail-brand">${product.brand}</div>
                <h1 class="detail-name">${product.name}</h1>
                <div class="detail-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-text">${product.rating} / 5.0</span>
                </div>
                <div class="detail-price">${product.price.toLocaleString()} сўм</div>
                <div class="detail-stock ${product.stock < 5 ? 'critical' : product.stock < 10 ? 'low' : 'available'}">
                    ${product.stock > 0 ? `На складе: ${product.stock} шт.` : 'Нет в наличии'}
                </div>
                <button class="btn-primary" onclick="event.stopPropagation(); addToCart(${product.id}); closeProductModal();" style="width: 100%; margin-top: 1rem;">
                    Добавить в корзину
                </button>
            </div>
        </div>
        <div class="product-specifications">
            <h3 class="specs-title">Характеристики</h3>
            <div class="specs-grid">
                ${specsHtml}
            </div>
        </div>
    `;
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--color-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideUp 0.3s ease-out;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Listen for storage changes (when updated from another tab/window)
window.addEventListener('storage', (e) => {
    if (e.key === 'products') {
        loadProductsFromStorage();
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            renderFeaturedProducts();
        } else if (window.location.pathname.includes('catalog.html')) {
            filterProducts();
        }
    } else if (e.key === 'cart') {
        cart = JSON.parse(e.newValue || '[]');
        updateCartUI();
    }
});

// Protect admin pages
window.addEventListener('load', () => {
    if (window.location.pathname.includes('admin.html') && !currentUser) {
        window.location.href = 'login.html';
    } else if (window.location.pathname.includes('admin.html') && currentUser.role !== 'admin') {
        window.location.href = 'index.html';
    }
});
