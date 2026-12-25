const sidebars = {
  abrigarSidebar: [

    {
      type: 'category',
      label: 'World',
      link: {
        type: 'doc',
        id: 'world/index',
      },
      items: [
        'world/map',
        'world/history',
        'world/economy',
        'world/people',
        'world/bestiary',
        'world/floriary',
        'world/cuisine',
        'world/holidays_and_seasons',
        'world/biomes',
        'world/item_catalogue',
        'world/homebrew',
      ],
    },

    {
      type: 'category',
      label: 'Nations',
      link: {
        type: 'doc',
        id: 'nations/index',
      },
      items: [
        'nations/arutu',
        'nations/balbia',
        'nations/eplem',
        'nations/farith',
        'nations/fratera',
        'nations/gacte',
        'nations/ishkari',
        'nations/koral',
        'nations/kulcin',
        'nations/lewe',
        'nations/minera',
        'nations/morgana',
        'nations/theNull',
        'nations/uxbrid',
        'nations/visia',
        'nations/theWoods',
        'nations/theWarcradleNations',

        
      ],
    },

    {
      type: 'category',
      label: 'Groups',
      link: {
        type: 'doc',
        id: 'groups/index',
      },
      items: [
        'groups/theMalunianPantheon',
        'groups/theDaganPantheon',
        'groups/theGinni',
        'groups/theSeven',
        'groups/theIronSword',
        'groups/theCourtOfLaughter',
        'groups/theEverwinters',
        'groups/theMaddocks',
        'groups/azureCorporation',
        'groups/theVanguard',
        'groups/theFangCollectors',
      ],
    },

    {
      type: 'doc',
      id: 'characters/index',
      label: 'Character Directory',
    },

    {
      type: 'category',
      label: 'Adventures',
      link: {
        type: 'doc',
        id: 'adventures/index',
      },
      items: [
        'adventures/eternities_edge',
        'adventures/royal_we',
        'adventures/stormwreck_isle',
        'adventures/swords_of_abrigar',
        'adventures/hammer_of_destiny',
        'adventures/legacy_of_shadow',
        'adventures/forge_of_the_false_father',
        'adventures/medley_of_the_green_moon',
        'adventures/amethyst_blight',
        'adventures/skeleton_crew',
        'adventures/the_hungry_ones',
      ],
    },

    {
      type: 'category',
      label: 'Other',
      link: {
        type: 'doc',
        id: 'other/index',
      },
      items: [
        'other/table_rules',
        'other/the_pale_weave',
        'other/extra_goodies',
      ],
    },

  ],
};

export default sidebars;