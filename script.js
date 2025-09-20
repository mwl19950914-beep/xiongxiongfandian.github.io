// 菜品数据
const dishes = {
    'noodles': [
        { name: '炝锅面', kisses: 12, description: '香辣可口的炝锅面，面条劲道，汤汁浓郁' },
        { name: '西红柿鸡蛋面', kisses: 10, description: '经典家常面，西红柿鸡蛋搭配，营养美味' },
        { name: '拌面', kisses: 8, description: '清爽拌面，配菜丰富，口感清爽' },
        { name: '火鸡面', kisses: 15, description: '韩式火鸡面，辣度适中，面条Q弹' }
    ],
    'stir-fry': [
        { name: '小炒肉', kisses: 18, description: '嫩滑小炒肉，配菜丰富，下饭神器' },
        { name: '红烧肉', kisses: 22, description: '肥瘦相间的红烧肉，软糯香甜' },
        { name: '红烧排骨', kisses: 25, description: '精选排骨，红烧入味，肉质鲜嫩' },
        { name: '猪肉粉丝炖粉条', kisses: 16, description: '猪肉粉丝搭配，汤汁浓郁，营养丰富' },
        { name: '酸辣土豆丝', kisses: 5, description: '爽脆土豆丝，酸辣开胃' },
        { name: '酸辣绿豆芽', kisses: 6, description: '清爽绿豆芽，酸辣爽口' },
        { name: '酸辣白菜', kisses: 7, description: '嫩白菜，酸辣调味，清爽解腻' },
        { name: '清炒菜心', kisses: 8, description: '嫩绿菜心，清炒保持原味' },
        { name: '蒜苔炒肉', kisses: 15, description: '蒜苔配肉丝，香味浓郁' },
        { name: '豆角炒肉', kisses: 14, description: '豆角配肉丝，家常美味' },
        { name: '炒平菇', kisses: 10, description: '鲜嫩平菇，简单炒制，口感鲜美' },
        { name: '芹菜炒肉', kisses: 13, description: '芹菜配肉丝，清香爽口' },
        { name: '西葫芦炒西红柿', kisses: 9, description: '西葫芦配西红柿，酸甜开胃' },
        { name: '青椒炒茄子', kisses: 11, description: '青椒配茄子，口感丰富' },
        { name: '烧茄子', kisses: 12, description: '软糯茄子，烧制入味' },
        { name: '面煎鸡', kisses: 20, description: '鸡肉配面筋，口感独特' },
        { name: '排骨土豆炖豆角', kisses: 18, description: '排骨配土豆豆角，营养丰富' },
        { name: '辣炒粉丝', kisses: 9, description: '粉丝配辣椒，口感爽滑' },
        { name: '辣炒花甲', kisses: 28, description: '新鲜花甲，辣炒入味' },
        { name: '麻辣虾尾', kisses: 35, description: '麻辣虾尾，香辣过瘾' }
    ],
    'cold-dishes': [
        { name: '鸡蛋蒜泥', kisses: 8, description: '鸡蛋配蒜泥，口感独特，开胃下饭' },
        { name: '凉拌苦瓜', kisses: 6, description: '清爽苦瓜，凉拌爽口，清热解毒' },
        { name: '凉拌笋丝', kisses: 7, description: '嫩笋丝，凉拌爽脆' },
        { name: '凉拌皮蛋木耳', kisses: 10, description: '皮蛋配木耳，口感丰富' },
        { name: '凉拌牛肉', kisses: 18, description: '嫩牛肉，凉拌入味' },
        { name: '炝拌土豆丝', kisses: 6, description: '土豆丝炝拌，口感爽脆' },
        { name: '炝拌黄瓜', kisses: 5, description: '黄瓜炝拌，清爽解腻' }
    ],
    'soup': [
        { name: '西红柿鸡蛋汤', kisses: 8, description: '经典汤品，西红柿鸡蛋搭配' },
        { name: '胡辣汤', kisses: 10, description: '河南特色胡辣汤，香辣开胃' },
        { name: '酸辣汤', kisses: 9, description: '酸辣汤，开胃暖胃' },
        { name: '豆腐青菜汤', kisses: 7, description: '清淡汤品，豆腐青菜搭配' },
        { name: '酒酿圆子汤', kisses: 12, description: '甜汤，酒酿配圆子，香甜可口' }
    ]
};

// 购物车数据
let cart = {};

// 当前选中的分类
let currentCategory = 'all';

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 绑定分类按钮事件
    bindCategoryEvents();
    
    // 绑定表单提交事件
    bindFormEvents();
    
    // 加载菜品
    loadDishes();
    
    // 更新购物车计数
    updateCartCount();
}

// 绑定分类按钮事件
function bindCategoryEvents() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有活动状态
            categoryBtns.forEach(b => b.classList.remove('active'));
            // 添加当前活动状态
            this.classList.add('active');
            
            // 更新当前分类
            currentCategory = this.dataset.category;
            
            // 重新加载菜品
            loadDishes();
        });
    });
}

// 绑定表单事件
function bindFormEvents() {
    const addDishForm = document.getElementById('addDishForm');
    addDishForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addNewDish();
    });
}

// 加载菜品
function loadDishes() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    let dishesToShow = [];
    
    if (currentCategory === 'all') {
        // 显示所有菜品
        Object.values(dishes).forEach(categoryDishes => {
            dishesToShow = dishesToShow.concat(categoryDishes);
        });
    } else {
        // 显示指定分类的菜品
        dishesToShow = dishes[currentCategory] || [];
    }
    
    dishesToShow.forEach(dish => {
        const dishCard = createDishCard(dish);
        menuGrid.appendChild(dishCard);
    });
}

// 创建菜品卡片
function createDishCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish-card';
    
    const cartQuantity = cart[dish.name] || 0;
    
    card.innerHTML = `
        <div class="dish-header">
            <h3 class="dish-name">${dish.name}</h3>
            <div class="dish-price">💋 ${dish.kisses} 个亲亲</div>
        </div>
        <p class="dish-description">${dish.description}</p>
        <div class="dish-actions">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity('${dish.name}', -1)">-</button>
                <span class="quantity-display">${cartQuantity}</span>
                <button class="quantity-btn" onclick="updateQuantity('${dish.name}', 1)">+</button>
            </div>
            <button class="add-to-cart" onclick="addToCart('${dish.name}')">
                <i class="fas fa-plus"></i> 加入菜单
            </button>
        </div>
    `;
    
    return card;
}

// 更新数量
function updateQuantity(dishName, change) {
    const currentQuantity = cart[dishName] || 0;
    const newQuantity = Math.max(0, currentQuantity + change);
    
    if (newQuantity === 0) {
        delete cart[dishName];
    } else {
        cart[dishName] = newQuantity;
    }
    
    updateCartCount();
    loadDishes(); // 重新加载以更新显示
}

// 添加到购物车
function addToCart(dishName) {
    cart[dishName] = (cart[dishName] || 0) + 1;
    updateCartCount();
    loadDishes(); // 重新加载以更新显示
}

// 更新购物车计数
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
    cartCount.textContent = totalItems;
}

// 显示添加菜品模态框
function showAddDishModal() {
    const modal = document.getElementById('addDishModal');
    modal.classList.add('show');
    modal.style.display = 'flex';
}

// 关闭添加菜品模态框
function closeAddDishModal() {
    const modal = document.getElementById('addDishModal');
    modal.classList.remove('show');
    modal.style.display = 'none';
    
    // 重置表单
    document.getElementById('addDishForm').reset();
}

// 添加新菜品
function addNewDish() {
    const name = document.getElementById('dishName').value;
    const category = document.getElementById('dishCategory').value;
    const kisses = parseInt(document.getElementById('dishPrice').value);
    const description = document.getElementById('dishDescription').value;
    
    // 验证输入
    if (!name || !category || isNaN(kisses) || kisses <= 0) {
        alert('请填写完整的菜品信息！');
        return;
    }
    
    // 检查菜品是否已存在
    const existingDish = dishes[category]?.find(dish => dish.name === name);
    if (existingDish) {
        alert('该菜品已存在！');
        return;
    }
    
    // 添加新菜品
    if (!dishes[category]) {
        dishes[category] = [];
    }
    
    dishes[category].push({
        name: name,
        kisses: kisses,
        description: description || '暂无描述'
    });
    
    // 关闭模态框
    closeAddDishModal();
    
    // 重新加载菜品
    loadDishes();
    
    alert('菜品添加成功！');
}

// 显示订单摘要
function showOrderSummary() {
    const modal = document.getElementById('orderModal');
    const orderItems = document.getElementById('orderItems');
    
    // 清空订单项目
    orderItems.innerHTML = '';
    
    if (Object.keys(cart).length === 0) {
        orderItems.innerHTML = '<p style="text-align: center; color: #7f8c8d;">菜单为空</p>';
    } else {
        let totalPrice = 0;
        
        Object.entries(cart).forEach(([dishName, quantity]) => {
            // 查找菜品信息
            let dishInfo = null;
            Object.values(dishes).forEach(categoryDishes => {
                const dish = categoryDishes.find(d => d.name === dishName);
                if (dish) dishInfo = dish;
            });
            
            if (dishInfo) {
                const itemTotal = dishInfo.kisses * quantity;
                totalPrice += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <div class="order-item-info">
                        <div class="order-item-name">${dishName}</div>
                        <div class="order-item-price">💋 ${dishInfo.kisses} 个亲亲 × ${quantity}</div>
                    </div>
                    <div class="order-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity('${dishName}', -1)">-</button>
                        <span class="quantity-display">${quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${dishName}', 1)">+</button>
                    </div>
                `;
                orderItems.appendChild(orderItem);
            }
        });
        
        // 更新总价
        document.getElementById('totalPrice').textContent = totalPrice;
    }
    
    modal.classList.add('show');
    modal.style.display = 'flex';
}

// 关闭订单模态框
function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.classList.remove('show');
    modal.style.display = 'none';
}

// 清空订单
function clearOrder() {
    if (confirm('确定要清空菜单吗？')) {
        cart = {};
        updateCartCount();
        loadDishes();
        closeOrderModal();
    }
}

// 下单功能
function placeOrder() {
    if (Object.keys(cart).length === 0) {
        alert('菜单为空，无法下单！');
        return;
    }
    
    // 计算总亲亲数量
    let totalKisses = 0;
    Object.entries(cart).forEach(([dishName, quantity]) => {
        // 查找菜品信息
        let dishInfo = null;
        Object.values(dishes).forEach(categoryDishes => {
            const dish = categoryDishes.find(d => d.name === dishName);
            if (dish) dishInfo = dish;
        });
        
        if (dishInfo) {
            totalKisses += dishInfo.kisses * quantity;
        }
    });
    
    // 显示下单成功反馈
    alert(`下单成功！\n\n您的订单包含 ${Object.keys(cart).length} 种菜品，共需要 💋 ${totalKisses} 个亲亲\n\n请先结账！`);
    
    // 关闭订单模态框
    closeOrderModal();
}


