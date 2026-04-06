import type { Schema, Struct } from '@strapi/strapi';

export interface HomePageHeroSectionItem extends Struct.ComponentSchema {
  collectionName: 'components_home_page_hero_section_items';
  info: {
    displayName: 'Hero Section Item';
  };
  attributes: {
    descriptionArabic: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    descriptionEnglish: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    media: Schema.Attribute.Media<'videos' | 'images'> &
      Schema.Attribute.Required;
    titleArabic: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    titleEnglish: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface HomePageStatistic extends Struct.ComponentSchema {
  collectionName: 'components_home_page_statistics';
  info: {
    description: '';
    displayName: 'statistic';
  };
  attributes: {
    descriptionArabic: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 250;
      }>;
    descriptionEnglish: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 250;
      }>;
    statisticArabic: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }>;
    statisticEnglish: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'home-page.hero-section-item': HomePageHeroSectionItem;
      'home-page.statistic': HomePageStatistic;
    }
  }
}
