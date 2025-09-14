  <template>
    <div>
      <top-box />
      <main-box/>
      <!-- <example/> -->
    </div>
  </template>

  <script>
  import MainBox from './components/MainBox.vue';
  import TopBox from "./components/TopBox.vue";
  export default {
    name: "App",
    data(){
      return{}
    },
    components: {
      TopBox,MainBox
    },
  };
  </script>

  <style>
  </style>
