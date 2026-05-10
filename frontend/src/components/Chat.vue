<template>
    <div v-if="showComponent && chat" class="chat" ref="chat">
        <button @click="handleClose" class="close-btn">Close</button>
        <div v-for="(message, index) in chat" :key="index">
            <p class="input">{{ message.input }}</p>
            <p class="response">{{ message.response }}</p>
        </div>
        <form @submit.prevent="handleSubmit" class="user-input">
            <input autofocus type="text" v-model="pokemonStore.chatInput"
                :placeholder="'Ask ' + pokemonStore.selectedMainPokemon.name">
            <button type="submit">Send</button>
        </form>
    </div>
    <div v-else-if="showComponent">
        Loading chats...
    </div>
</template>

<script>
import { usePokemonsStore } from '@/stores/Pokemons';
import { API } from '@/api/api';

export default {
    data() {
        return {
            pokemonStore: usePokemonsStore(),
            chat: null,
            showComponent: false
        }
    },

    created() {
        const getPokemonChats = async () => {
            try {
                const response = await API.getChatsByPokemonID(this.pokemonStore.selectedMainPokemon.id)
                this.chat = response.data
            } catch (error) {
                console.log(error)
            }
        }

        getPokemonChats()
    },

    mounted() {
        setTimeout(() => {
            this.showComponent = true
        }, 500);
    },

    methods: {
        async handleSubmit() {
            if (!this.pokemonStore.chatInput) return
            if (!this.pokemonStore.pokemonsWithChat.includes(this.pokemonStore.selectedMainPokemon.id)) {
                this.pokemonStore.pokemonsWithChat.push(this.pokemonStore.selectedMainPokemon.id)
            }
            const input = this.pokemonStore.chatInput
            this.pokemonStore.chatInput = ''
            this.chat.push({
                input,
                response: 'Loading...',
            })
            try {
                const response = await API.postChat(this.pokemonStore.selectedMainPokemon.id, {
                    input,
                })
                this.chat[this.chat.length - 1].response = response.data.response
            } catch (error) {
                console.log(error);
                this.chat[this.chat.length - 1].response = 'Error'
            }
        },

        handleClose() {
            this.pokemonStore.chatMode = false
        },

        scrollBottom() {
            this.$nextTick(() => {
                const el = this.$refs.chat
                if (!el) return
                el.scrollTo({
                    top: el.scrollHeight,
                    behavior: 'smooth',
                })
            })
        }
    },

    watch: {
        chat: {
            handler() {
                this.scrollBottom()
            },
            deep: true,
            immediate: true,
        }
    }
}
</script>

<style scoped>
.chat {
    flex-grow: 1;
    width: 50%;
    height: 85vh;
    overflow-y: auto;
    scrollbar-width: none;
    position: relative;
    animation: fadeIn .2s ease-in-out;
}

.close-btn {
    position: absolute;
    top: 1rem;
    left: 1rem;
}

.input {
    width: 80%;
    text-align: right;
    background-color: rgb(130, 130, 230);
    color: white;
    padding: 1rem;
    border-radius: 1rem;
    margin: 1rem 1rem 1rem auto;
}

.response {
    width: 80%;
    text-align: left;
    background-color: rgb(230, 130, 130);
    color: white;
    padding: 1rem;
    border-radius: 1rem;
    margin: 1rem;
}

.user-input {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1rem;
    position: fixed;
    bottom: 0;
    left: 50%;
    right: 0;
    border: 2px solid rgb(180, 130, 180);
    border-radius: 1rem;
    padding: .5rem;
    background-color: white;
}

.user-input>input {
    flex-grow: 1;
    border: none;
    outline: none;
    color: rgb(180, 130, 180);
    font-size: 1rem;
}

.user-input>button {
    border-radius: 1rem;
    background-color: rgb(180, 130, 180);
    color: white;
    cursor: pointer;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>
