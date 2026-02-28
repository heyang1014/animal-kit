<template>
  <div class="home">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
          <div class="flex items-center gap-2">
            <el-icon class="text-emerald-600 text-2xl"><Aim /></el-icon>
            <span class="text-xl font-bold text-gray-900">VetDiag HK</span>
          </div>
          <div class="hidden md:flex space-x-8">
            <a href="#products" class="text-gray-600 hover:text-emerald-600 transition-colors">产品中心</a>
            <a href="#qualifications" class="text-gray-600 hover:text-emerald-600 transition-colors">资质认证</a>
            <a href="#about" class="text-gray-600 hover:text-emerald-600 transition-colors">关于我们</a>
            <router-link to="/admin" class="text-gray-600 hover:text-emerald-600 transition-colors">后台管理</router-link>
          </div>
          <el-button type="primary" round>联系我们</el-button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <header class="relative bg-emerald-900 py-24 overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <img src="https://picsum.photos/seed/lab/1920/1080" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
          专业动物检测试剂 <br/><span class="text-emerald-400">守护伴侣动物健康</span>
        </h1>
        <p class="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
          位于香港，致力于为宠物医院、养殖场提供高灵敏度、高特异性的快速检测试剂盒。
        </p>
        <div class="flex justify-center gap-4">
          <el-button type="primary" size="large" @click="scrollTo('products')">查看产品</el-button>
          <el-button size="large" plain @click="scrollTo('qualifications')">了解资质</el-button>
        </div>
      </div>
    </header>

    <!-- Products Section -->
    <section id="products" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">热销产品</h2>
          <p class="text-gray-600">多种类覆盖，快速出结果，操作简单</p>
        </div>
        
        <div v-if="loading" class="flex justify-center py-12">
          <el-skeleton :rows="5" animated />
        </div>
        
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="product in products" :key="product.id" class="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
            <div class="aspect-video overflow-hidden">
              <img :src="product.image_url" :alt="product.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div class="p-6">
              <div class="flex justify-between items-start mb-2">
                <span class="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{{ product.category }}</span>
                <span class="text-lg font-bold text-emerald-600">HK$ {{ product.price }}</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-gray-500 text-sm mb-4 line-clamp-2">{{ product.description }}</p>
              <div class="flex items-center gap-2 text-xs text-gray-400 mb-6">
                <el-icon><Checked /></el-icon>
                <span>资质: {{ product.qualifications }}</span>
              </div>
              <el-button class="w-full" type="primary" plain>立即咨询</el-button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Qualifications Section -->
    <section id="qualifications" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-6">权威资质认证</h2>
            <p class="text-gray-600 mb-8 leading-relaxed">
              我们的所有产品均通过严格的质量控制体系。从原材料采购到成品出库，每一个环节都符合国际标准。
              目前已获得多项国际及地区认证，确保检测结果的准确性与可靠性。
            </p>
            <ul class="space-y-4">
              <li v-for="item in certs" :key="item" class="flex items-center gap-3">
                <el-icon class="text-emerald-500"><CircleCheckFilled /></el-icon>
                <span class="text-gray-700 font-medium">{{ item }}</span>
              </li>
            </ul>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
              <div class="text-4xl font-bold text-emerald-600 mb-2">ISO</div>
              <div class="text-sm text-gray-500">9001:2015 认证</div>
            </div>
            <div class="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
              <div class="text-4xl font-bold text-emerald-600 mb-2">CE</div>
              <div class="text-sm text-gray-500">欧盟准入认证</div>
            </div>
            <div class="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
              <div class="text-4xl font-bold text-emerald-600 mb-2">GMP</div>
              <div class="text-sm text-gray-500">生产质量规范</div>
            </div>
            <div class="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
              <div class="text-4xl font-bold text-emerald-600 mb-2">CNAS</div>
              <div class="text-sm text-gray-500">实验室认可</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div class="col-span-1 md:col-span-2">
            <div class="flex items-center gap-2 mb-6">
              <el-icon class="text-emerald-400 text-2xl"><Aim /></el-icon>
              <span class="text-xl font-bold">VetDiag HK</span>
            </div>
            <p class="text-gray-400 mb-6 max-w-sm">
              专注动物体外诊断事业，为全球客户提供优质的检测解决方案。
            </p>
          </div>
          <div>
            <h4 class="font-bold mb-6">快速链接</h4>
            <ul class="space-y-4 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">产品目录</a></li>
              <li><a href="#" class="hover:text-white transition-colors">技术支持</a></li>
              <li><a href="#" class="hover:text-white transition-colors">新闻动态</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-6">联系我们</h4>
            <ul class="space-y-4 text-gray-400">
              <li class="flex items-center gap-2">
                <el-icon><Location /></el-icon>
                <span>香港九龙尖沙咀...</span>
              </li>
              <li class="flex items-center gap-2">
                <el-icon><Message /></el-icon>
                <span>info@vetdiag-hk.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="border-top border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          © 2024 VetDiag HK. All rights reserved.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const products = ref<any[]>([]);
const loading = ref(true);
const certs = ['ISO 9001 质量管理体系认证', '欧盟 CE 认证', '农业部兽药 GMP 认证', 'CNAS 实验室认可'];

const fetchProducts = async () => {
  try {
    const res = await axios.get('/api/products');
    products.value = res.data;
  } catch (err) {
    console.error('Failed to fetch products', err);
  } finally {
    loading.value = false;
  }
};

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

onMounted(fetchProducts);
</script>

<style scoped>
.home {
  scroll-behavior: smooth;
}
</style>
