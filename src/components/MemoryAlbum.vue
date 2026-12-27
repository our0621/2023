<template>
  <div class="album-container">
    <div
      class="panel"
      v-for="(item, index) in props.content"
      @click="show(index)"
      :class="{ 'active': item.actived }"
    >
      <img :src="item.url" alt="" loading="lazy" draggable="false">
      <h3>{{ item.title }}</h3>
    </div>
  </div>
</template>

<script setup>
import { getCurrentInstance } from 'vue';

const props = defineProps({
  content:{
    title: '', 
    actived: false, 
    url: ''
  }
})

const _this = getCurrentInstance()

// 展开图片
const show = (index) => {
  props.content.forEach((item, _index) => {
    item.actived = _index === index
  })
  _this.update()
}
</script>

<style lang="scss" scoped>
.album-container {
  display: flex;
  align-items: center;
  width: 90vw;
  height: 100vh;
  flex-flow: wrap;

  img {
    top: 0;
    left: 0;
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
    vertical-align: bottom;
    transition: all 2.5s linear;
    filter: blur(2px);
  }
}

.panel {
  height: 80%;
  border-radius: 50px;
  color: #fff;
  cursor: pointer;
  flex: 5%;
  margin: 50px 10px;
  position: relative;
  transition: all 700ms ease-in;
  overflow: hidden;
}

.panel img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: filter 300ms ease;
  filter: blur(1.5px);
}

.panel h3 {
  font-size: 22px;
  position: absolute;
  bottom: 20px;
  left: 20px;
  margin: 0;
  opacity: 0;
  z-index: 2;
}

.panel.active {
  flex: 50%;
}

.panel.active img {
  filter: none;
}

.panel.active h3 {
  opacity: 1;
  transition: opacity 0.3s ease-in 0.4s;
}

@media (max-width: 600px) {
  .album-container{
    height: 50vh;
  }

  .panel.active h3 {
    font-size: 18px;
  }
}
</style>