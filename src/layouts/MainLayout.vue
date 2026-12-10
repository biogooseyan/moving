<template>
  <q-layout view="hHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title>VAN GOgh Removals</q-toolbar-title>
        <q-btn flat to="/" label="Home" />
        <q-btn flat to="/services" label="Services" />
        <q-btn flat to="/about" label="About" />
        <q-btn flat to="/reviews" label="Reviews" />
        <q-btn flat to="/contact" label="Contact" />
        <q-btn flat to="/policies" label="Policies" />
        <q-btn color="accent" text-color="black" to="/contact" label="Get a Quote" />
      </q-toolbar>
    </q-header>
    <q-page-container>
      <router-view />
    </q-page-container>
    <q-footer class="bg-grey-9 text-white">
      <div class="q-pa-md text-center">© VAN GOgh Removals Ltd — London & UK Removals</div>
    </q-footer>
  </q-layout>
</template>
<script setup></script>
