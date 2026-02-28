<template>
  <div class="admin-container min-h-screen bg-gray-100 flex">
    <!-- Sidebar -->
    <div class="w-64 bg-emerald-900 text-white flex-shrink-0">
      <div class="p-6 flex items-center gap-2 border-b border-emerald-800">
        <el-icon class="text-2xl"><Setting /></el-icon>
        <span class="font-bold text-lg">VetDiag 管理后台</span>
      </div>
      <nav class="mt-6">
        <div class="px-6 py-3 bg-emerald-800 border-l-4 border-emerald-400 flex items-center gap-3">
          <el-icon><Box /></el-icon>
          <span>产品管理</span>
        </div>
        <router-link to="/" class="px-6 py-3 hover:bg-emerald-800 flex items-center gap-3 transition-colors">
          <el-icon><HomeFilled /></el-icon>
          <span>返回首页</span>
        </router-link>
      </nav>
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <header class="bg-white shadow-sm h-16 flex items-center justify-between px-8">
        <h2 class="text-xl font-bold text-gray-800">产品列表</h2>
        <el-button type="primary" @click="openAddDialog">
          <el-icon class="mr-1"><Plus /></el-icon> 新增产品
        </el-button>
      </header>

      <main class="p-8 overflow-y-auto">
        <el-card shadow="never" class="border-none">
          <el-table :data="products" style="width: 100%" v-loading="loading">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column label="图片" width="120">
              <template #default="scope">
                <el-image 
                  class="w-16 h-12 rounded" 
                  :src="scope.row.image_url" 
                  fit="cover" 
                  :preview-src-list="[scope.row.image_url]"
                  preview-teleported
                />
              </template>
            </el-table-column>
            <el-table-column prop="name" label="产品名称" min-width="200" />
            <el-table-column prop="category" label="分类" width="120" />
            <el-table-column prop="price" label="价格 (HK$)" width="120" />
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
                <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </main>
    </div>

    <!-- Add/Edit Dialog -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑产品' : '新增产品'"
      width="500px"
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="form.name" placeholder="请输入产品名称" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="form.category" placeholder="请选择分类" class="w-full">
            <el-option label="犬类检测" value="犬类检测" />
            <el-option label="猫类检测" value="猫类检测" />
            <el-option label="禽类检测" value="禽类检测" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="form.price" :min="0" class="w-full" />
        </el-form-item>
        <el-form-item label="图片链接">
          <el-input v-model="form.image_url" placeholder="https://..." />
        </el-form-item>
        <el-form-item label="资质">
          <el-input v-model="form.qualifications" placeholder="ISO9001, CE..." />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { ElMessage, ElMessageBox } from 'element-plus';

const products = ref<any[]>([]);
const loading = ref(true);
const dialogVisible = ref(false);
const isEdit = ref(false);
const submitting = ref(false);

const form = ref({
  id: null,
  name: '',
  category: '',
  price: 0,
  image_url: '',
  qualifications: '',
  description: ''
});

const fetchProducts = async () => {
  loading.value = true;
  try {
    const res = await axios.get('/api/products');
    products.value = res.data;
  } catch (err) {
    ElMessage.error('获取产品列表失败');
  } finally {
    loading.value = false;
  }
};

const openAddDialog = () => {
  isEdit.value = false;
  form.value = {
    id: null,
    name: '',
    category: '',
    price: 0,
    image_url: '',
    qualifications: '',
    description: ''
  };
  dialogVisible.value = true;
};

const handleEdit = (row: any) => {
  isEdit.value = true;
  form.value = { ...row };
  dialogVisible.value = true;
};

const handleDelete = (id: number) => {
  ElMessageBox.confirm('确定要删除该产品吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      await axios.delete(`/api/products/${id}`);
      ElMessage.success('删除成功');
      fetchProducts();
    } catch (err) {
      ElMessage.error('删除失败');
    }
  });
};

const submitForm = async () => {
  submitting.value = true;
  try {
    if (isEdit.value) {
      await axios.put(`/api/products/${form.value.id}`, form.value);
      ElMessage.success('修改成功');
    } else {
      await axios.post('/api/products', form.value);
      ElMessage.success('添加成功');
    }
    dialogVisible.value = false;
    fetchProducts();
  } catch (err) {
    ElMessage.error('操作失败');
  } finally {
    submitting.value = false;
  }
};

onMounted(fetchProducts);
</script>

<style scoped>
.admin-container {
  font-family: 'Inter', sans-serif;
}
</style>
