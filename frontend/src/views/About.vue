<template>
    <div class="about">
        <p>This page is still under construction :(</p>
        <img src="../../public/pokemon-no-img.png" alt="no pokemon image available">
    </div>
</template>

<script>
import Back from '@/components/Back.vue';

export default {
    components: { Back },

    mounted() {
        
    },
}
</script>

<style scoped>
.about {
    height: 100vh;
    display: flex;
    align-items: center;
    flex-direction: column;
    background-color: black;
    color: white;
}

p {
    font-size: 3rem;
}
</style>
